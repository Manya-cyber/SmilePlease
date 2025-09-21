import React from 'react';
import { useNavigate } from "react-router-dom";
import SmileBackground from '../components/SmileBackground';

function Home() {
  const navigate = useNavigate();
  return (
    <div className='bg-yellow-100 h-screen flex items-center justify-center '>
      <SmileBackground />

      <div className='flex flex-col gap-6 items-center text-center px-4'>
        <h1 className='text-3xl md:text-5xl lg:text-6xl font-serif text-yellow-800 animate-pulse'>
          One smile at a time!
        </h1>
        <p className='text-yellow-900 text-lg md:text-xl'>
          Capture your brightest moments and save them in your personal gallery.
        </p>
        <button
          className='bg-yellow-500 p-4 rounded-full text-white text-2xl shadow-lg  hover:bg-amber-700 hover:scale-105 transition-transform duration-300'
          onClick={() => navigate("/cam")}
        >
          Capture your Smile
        </button>
      </div>
    </div>
  );
}

export default Home;
