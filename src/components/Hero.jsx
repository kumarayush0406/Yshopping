import React, { useEffect, useState } from 'react'
import Navbar from './Navbar'
import pairGlasses from '../assets/pairGlasses.avif'
import blackGlasses from '../assets/blackGlasses.avif'
import goldenGlasses from '../assets/goldenGlasses.avif'

const Hero = () => {

  const [currentIndex,setCurrentIndex]= useState(0);

  const slides = [
         {
          bgColor:'bg-violet-500',
          image:pairGlasses,
          alt: 'Fashion model 1'
         },
           {
          bgColor:'bg-red-500',
          image:blackGlasses,
          alt: 'Fashion model 2'
         },
           {
          bgColor:'bg-green-500',
          image:goldenGlasses,
          alt: 'Fashion model 3'
         },
  ];
useEffect(()=>{
  const interval = setInterval(()=>{
    setCurrentIndex((prevIndex)=>(prevIndex + 1)% slides.length);
  },3000);
  return()=>clearInterval(interval);
},[]);

const currentSlide = slides[currentIndex];

  return (
    <div className={`min-h-screen transition-colors duration-1000 overflow-hidden ${currentSlide.bgColor}`}>
      <Navbar/>
      <div className='container mx-auto px-4 md:px-8 lg:px-16 h-[calc(90vh-80px)] flex items-center justify-center'>
<div className='relative group w-full flex justify-center items-center'>
<div className='absolute inset-0 flex items-center justify-center pointer-events-none'
data-aos='fade-up'
data-aos-duration='1500'>
  <span className='text-[4rem] md:text-[12rem] lg:text-[17rem] font-black text-black/20 select-none whitespace-nowrap animate-pulse'>
    Fashion
  </span>
</div>
</div>
      </div>
    </div>
  )
}

export default Hero