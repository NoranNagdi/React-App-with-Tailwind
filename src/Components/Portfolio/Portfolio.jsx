import React from 'react'
import SectionHeader from '../SectionHeader/SectionHeader'
import portfolio1 from "../../assets/images/imgi_1_poert1.png"
import portfolio2 from "../../assets/images/imgi_2_port2.png"
import portfolio3 from "../../assets/images/imgi_3_port3.png"
import { useState , useEffect} from 'react'

export default function Portfolio() {
  const [selectedImage, setSelectedImage] = useState(null);

  useEffect(() => {
    document.title = "Portfolio";
  }, []);

  return (
    <section className='text-center mb-8'>
      <div className="container">
        <SectionHeader title="Portfolio Component" color={`var(--color-second-color)`} />
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          <div className="col-span-1">
            <div className="relative overflow-hidden" onClick={() => setSelectedImage(portfolio1)}>
              <img src={portfolio1} alt="" className='w-full rounded-lg' />
              <div className="absolute inset-0 flex justify-center items-center cursor-pointer opacity-0 rounded-lg bg-main-color hover:opacity-75 transition-all duration-500">
                <i className="text-white font-bold text-7xl fa-solid fa-plus"></i>
              </div>
            </div>
          </div>

          <div className="col-span-1">
            <div className="relative overflow-hidden" onClick={() => setSelectedImage(portfolio2)}>
              <img src={portfolio2} alt="" className='w-full rounded-lg' />
              <div className="absolute inset-0 flex justify-center items-center cursor-pointer opacity-0 rounded-lg bg-main-color hover:opacity-75 transition-all duration-500">
                <i className="text-white font-bold text-7xl fa-solid fa-plus"></i>
              </div>
            </div>
          </div>

          <div className="col-span-1">
            <div className="relative overflow-hidden" onClick={() => setSelectedImage(portfolio3)}>
              <img src={portfolio3} alt="" className='w-full rounded-lg' />
              <div className="absolute inset-0 flex justify-center items-center cursor-pointer opacity-0 rounded-lg bg-main-color hover:opacity-75 transition-all duration-500">
                <i className="text-white font-bold text-7xl fa-solid fa-plus"></i>
              </div>
            </div>
          </div>

          <div className="col-span-1">
            <div className="relative overflow-hidden" onClick={() => setSelectedImage(portfolio1)}>
              <img src={portfolio1} alt="" className='w-full rounded-lg' />
              <div className="absolute inset-0 flex justify-center items-center cursor-pointer opacity-0 rounded-lg bg-main-color hover:opacity-75 transition-all duration-500">
                <i className="text-white font-bold text-7xl fa-solid fa-plus"></i>
              </div>
            </div>
          </div>

          <div className="col-span-1">
            <div className="relative overflow-hidden" onClick={() => setSelectedImage(portfolio1)}>
              <img src={portfolio2} alt="" className='w-full rounded-lg' />
              <div className="absolute inset-0 flex justify-center items-center cursor-pointer opacity-0 rounded-lg bg-main-color hover:opacity-75 transition-all duration-500">
                <i className="text-white font-bold text-7xl fa-solid fa-plus"></i>
              </div>
            </div>
          </div>

          <div className="col-span-1">
            <div className="relative overflow-hidden" onClick={() => setSelectedImage(portfolio1)}>
              <img src={portfolio3} alt="" className='w-full rounded-lg' />
              <div className="absolute inset-0 flex justify-center items-center cursor-pointer opacity-0 rounded-lg bg-main-color hover:opacity-75 transition-all duration-500">
                <i className="text-white font-bold text-7xl fa-solid fa-plus"></i>
              </div>
            </div>
          </div>

        </div>
      </div>

      {selectedImage && (
        <div className="fixed inset-0 flex items-center justify-center bg-[rgba(13,_110,_250,_0.25)]" onClick={() => setSelectedImage(null)}>
          <div className="object-contain max-w-[40%]" onClick={(e) => e.stopPropagation()}>
            <img src={selectedImage} alt="" className='w-full' />
          </div>
        </div>
      )}
    </section>
  )
}
