import React, { useEffect, useState } from 'react'
import Navbar from './Navbar'
import pairGlasses from '../assets/pairGlasses.avif'
import blackGlasses from '../assets/blackGlasses.avif'
import goldenGlasses from '../assets/goldenGlasses.avif'

const Hero = () => {

  const [currentIndex,setCurrentIndex]= useState(0);

  const slides = [
         {
          bgColor:'bg-orange-500',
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
    </div>
  )
}

export default Hero