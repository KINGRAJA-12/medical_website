from rest_framework import generics, views, status
from rest_framework.permissions import AllowAny, IsAuthenticated
from rest_framework.response import Response
from rest_framework_simplejwt.tokens import RefreshToken
from .models import MyUser
from .serializers import RegisterSerializer, LoginSerializer
import os
import pickle
from django.conf import settings

ROOT_DIR=os.path.dirname(settings.BASE_DIR)
print("root",ROOT_DIR)
model_path=os.path.join(ROOT_DIR,"backend","model.pkl")
scaler_path=os.path.join(ROOT_DIR,"backend","scaler.pkl")
with open(model_path,"rb") as m:
    model=pickle.load(m)
with open(scaler_path,"rb") as s:
    scaler=pickle.load(s)

class RegisterViews(generics.CreateAPIView):
    queryset = MyUser.objects.all()
    serializer_class = RegisterSerializer
    permission_classes = [AllowAny]


class LoginView(views.APIView):
    permission_classes = [AllowAny]

    def generate_token(self, user):
        token = RefreshToken.for_user(user)
        return {"refresh": str(token), "access": str(token.access_token)}

    def post(self, request):
        serializer = LoginSerializer(data=request.data)
        if serializer.is_valid():
            user = serializer.validated_data["user"]
            token = self.generate_token(user)
            return Response(token, status=status.HTTP_200_OK)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


class LogoutView(views.APIView):
    permission_classes = [IsAuthenticated]

    def post(self, request):
        try:
            refresh_token = request.data["refresh"]
            token = RefreshToken(refresh_token)
            token.blacklist()
            return Response({"message": "Logout successful"}, status=status.HTTP_200_OK)
        except Exception as e:
            return Response({"message": str(e)}, status=status.HTTP_400_BAD_REQUEST)

class ProfileView(views.APIView):
    permission_classes=[IsAuthenticated]
    def get(self,request):
        try:
            serializer=RegisterSerializer(instance=request.user)
            return Response({"user":serializer.data},status=status.HTTP_200_OK)
        except Exception as e:
            return Response({"message":str(e)},status=status.HTTP_500_INTERNAL_SERVER_ERROR)
class PredictResult(views.APIView):
    permission_classes = [IsAuthenticated]
    def post(self, request):
        try:
            Pregnancies = request.data.get("Pregnancies")
            BloodPressure = request.data.get("BloodPresure")
            Glucose = request.data.get("Glucose")
            SkinThickness = request.data.get("skin_thickness")
            Insulin = request.data.get("Insulin")
            BMI = request.data.get("BMI")
            DiabetesPedigreeFunction = request.data.get("diabetes_pedigree_func")
            Age = request.data.get("age")
            print(Pregnancies,BloodPressure,Glucose,SkinThickness,Insulin,BMI,DiabetesPedigreeFunction,Age)
            if (
                Pregnancies is None or BloodPressure is None or Glucose is None or
                SkinThickness is None or Insulin is None or BMI is None or
                DiabetesPedigreeFunction is None or Age is None
            ):
                return Response({"message": "All fields are required"}, status=status.HTTP_400_BAD_REQUEST)
            features = [
                int(Pregnancies),
                float(Glucose),
                float(BloodPressure),
                float(SkinThickness),
                float(Insulin),
                float(BMI),
                float(DiabetesPedigreeFunction),
                int(Age),
            ]
            scaled = scaler.transform([features])
            prediction = model.predict(scaled)
            result = int(prediction[0])

            return Response({"result": result}, status=status.HTTP_200_OK)

        except Exception as e:
            return Response({"message": str(e)}, status=status.HTTP_500_INTERNAL_SERVER_ERROR)