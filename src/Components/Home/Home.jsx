import React from 'react'
import home_image from "../../assets/images/imgi_1_avataaars.svg"
import SectionHeader from '../SectionHeader/SectionHeader'
import { useEffect } from 'react';

export default function Home() {

  useEffect(() => {
    document.title = "Home";
  }, []);

  return (
    <section className='bg-main-color min-h-screen text-white text-center'>
      <div className="container">
        <div className="flex flex-col items-center justify-center">
          <div className="mt-3">
            <img src={home_image} alt="" className='w-full' />
          </div>
          <SectionHeader title = "Start Framework" color = "white"/>
          <p className='mb-5'>Graphic Artist - Web Designer - Illustrator</p>
        </div>
      </div>
    </section>
  )
}
