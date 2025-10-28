import React from 'react';
import wave from '../assets/wave4.svg'
import { useNavigate } from 'react-router-dom';
import Features from '../Components/Features';

const Home = () => {
  const navigate = useNavigate();
  const handlegetStarted =()=>{
      navigate("/signup")
  }
  const handleLogin =()=>{
     navigate("/login")
  }
  return (
    <div className="min-h-screen  flex flex-col ">

      {/* Hero Section */}
      <section
        className="flex flex-col  h-contain items-center pt-[100px]   w-full  bg-green-200  justify-center flex-grow text-center relative overflow-hidden" >
        {/* Decorative Circle */}
        <div className="absolute top-10 right-0 w-32 h-32 bg-green-700 rounded-full "></div> 
        <div className="absolute top-6 left-[50px] w-32 h-32 bg-green-700 rounded-full "></div> 
        <div className="absolute top-[300px] left-[200px] w-32 h-32 bg-green-700 rounded-full "></div>
       

        <h1 className="text-4xl md:text-6xl  font-bold text-green-800 mb-4">
          Manage Your Tickets <span className="text-green-700">Effortlessly</span>
        </h1>

        <p className="text-lg text-gray-600 max-w-xl mb-8">
          A simple and secure ticket management system to help you track, resolve, and organize all your support requests.
        </p>

        <div className="space-x-4">
          <button onClick={handlegetStarted} className="px-6 py-3 bg-green-700 shadow-lg  text-white rounded-lg hover:bg-green-800 transition">
            Get Started
          </button>
          <button onClick={handleLogin} className="px-6 py-3 border border-green-700 shadow-lg text-green-700 rounded-lg hover:bg-green-700 hover:text-white transition">
            Login
          </button>
        </div>
        
          
        <img src={wave} alt=""/>
    
      
        
      </section>
      <Features/>
      

   
    </div>
  );
};

export default Home;
