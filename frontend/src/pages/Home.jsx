import React, { useState } from 'react'
import Navbar from '../components/Navbar'
import dt from "./../assets/dtr.png"
import { useAuth } from '../hooks/useAuth'
const Home = () => {
  let {isPredicting,predict,result}=useAuth();
  let [Pregnancies,setPregnacies]=useState(0);
  let [BloodPresure,setBloodpressure]=useState(0);
  let [Glucose,setGlucose]=useState(0);
  let [skin_thickness,setSkinThickness]=useState(0);
  let [Insulin,setInsulin]=useState(0);
  let [BMI,setBmi]=useState(0);
  let [diabetes_pedigree_func,setDiabetesPedigreeFunc]=useState(0);
  let [age,setAge]=useState(0);
  let handlePredict=async()=>{
    await predict(Pregnancies,BloodPresure,Glucose,skin_thickness,Insulin,BMI,diabetes_pedigree_func,age);
    setPregnacies(0);
    setBloodpressure(0);
    setGlucose(0);
    setSkinThickness(0);
    setInsulin(0);
    setBmi(0);
    setDiabetesPedigreeFunc(0);
    setAge(0);
  }
  return (
    <div className='w-full flex flex-col items-center min-h-screen bg-gradient-to-tr from-blue-300 via-blue-100 to-blue-50 border-black'>
      <Navbar/>
      
      <section className='w-full min-h-full flex flex-col-reverse justify-center items-center lg:grid lg:grid-cols-2  gap-2 p-14'>
        <div className='flex flex-col min-h-screen justify-center md:ml-10 items-center space-y-6'>
          <div className='lg:h-[80vh] flex flex-col justify-center items-center'>
            <h1 className='lg:text-5xl text-3xl text-center font-bold text-blue-600'>
              Healthy Habits Are Your Heart’s Desire ❤️
            </h1>
            <h6 className='text-gray-600 text-center'>
              Here you can check if you might have diabetes or not.
            </h6>
          </div>
          <div className='grid grid-cols-2 gap-4 m-4 bg-white shadow-lg rounded-xl p-6 border border-blue-200 w-full'>
            <div>
              <label className='block text-sm font-semibold text-blue-600'>Pregnancies</label>
              <input onChange={e=>setPregnacies(e?.target?.value)} value={Pregnancies} type="number" placeholder="Enter pregnancies" className='w-full px-3 py-2 rounded-lg border border-blue-300 outline-none focus:ring-2 focus:ring-blue-500'/>
            </div>
            <div>
              <label className='block text-sm font-semibold text-blue-600'>Glucose</label>
              <input onChange={e=>setGlucose(e?.target?.value)} value={Glucose} type="number" placeholder="Enter glucose level" className='w-full px-3 py-2 rounded-lg border border-blue-300 outline-none focus:ring-2 focus:ring-blue-500'/>
            </div>
            <div>
              <label className='block text-sm font-semibold text-blue-600'>Blood Pressure</label>
              <input onChange={e=>setBloodpressure(e?.target?.value)} value={BloodPresure} type="number" placeholder="Enter blood pressure" className='w-full px-3 py-2 rounded-lg border border-blue-300 outline-none focus:ring-2 focus:ring-blue-500'/>
            </div>
            <div>
              <label className='block text-sm font-semibold text-blue-600'>Skin Thickness</label>
              <input onChange={e=>setSkinThickness(e?.target?.value)} value={skin_thickness} type="number" placeholder="Enter skin thickness" className='w-full px-3 py-2 rounded-lg border border-blue-300 outline-none focus:ring-2 focus:ring-blue-500'/>
            </div>
            <div>
              <label className='block text-sm font-semibold text-blue-600'>Insulin</label>
              <input onChange={e=>setInsulin(e?.target?.value)} value={Insulin} type="number" placeholder="Enter insulin level" className='w-full px-3 py-2 rounded-lg border border-blue-300 outline-none focus:ring-2 focus:ring-blue-500'/>
            </div>
            <div>
              <label className='block text-sm font-semibold text-blue-600'>BMI</label>
              <input onChange={e=>setBmi(e?.target?.value)} value={BMI} type="number" step="0.1" placeholder="Enter BMI" className='w-full px-3 py-2 rounded-lg border border-blue-300 outline-none focus:ring-2 focus:ring-blue-500'/>
            </div>
            <div>
              <label className='block text-sm font-semibold text-blue-600'>Diabetes Pedigree Function</label>
              <input onChange={e=>setDiabetesPedigreeFunc(e?.target?.value)} value={diabetes_pedigree_func} type="number" step="0.01" placeholder="Enter value" className='w-full px-3 py-2 rounded-lg border border-blue-300 outline-none focus:ring-2 focus:ring-blue-500'/>
            </div>
            <div>
              <label className='block text-sm font-semibold text-blue-600'>Age</label>
              <input onChange={e=>setAge(e?.target?.value)} value={age} type="number" placeholder="Enter age" className='w-full px-3 py-2 rounded-lg border border-blue-300 outline-none focus:ring-2 focus:ring-blue-500'/>
            </div>
            <div className='col-span-2 flex justify-center pt-2'>
              <button onClick={handlePredict} disabled={isPredicting} type="submit" className='bg-blue-600 text-white px-6 py-2 rounded-lg font-semibold hover:bg-blue-700 transition'>
               {isPredicting?"loading...":"Check Diabetes"}
              </button>
            </div>
            <div className="col-span-2 flex justify-center pt-4">
              {result === 1 && (
                <p className="text-red-600 font-bold text-lg bg-red-100 border border-red-300 rounded-lg px-4 py-2 shadow">
                  🚨 Possible to have diabetes
                  </p>
                )}{result === 0 && (
                <p className="text-green-600 font-bold text-lg bg-green-100 border border-green-300 rounded-lg px-4 py-2 shadow">
                  ✅ No diabetes
                  </p>
  )}
</div>
          </div>
        </div>
        <div className='flex justify-center items-center lg:fixed lg:top-1/4 lg:right-24'>
          <img src={dt} alt="Diabetes Test" className='max-w-md w-full rounded-lg shadow-md'/>
        </div>
      </section>
    </div>
  )
}

export default Home
