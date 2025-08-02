import React from 'react'

export default function SectionHeader({ title, color }) {
    return (
        <div>
            <h1 style={{color}} className='uppercase mt-5 text-center'>{title}</h1>
            <div className="flex justify-center items-center my-4">
                <div className="w-20 h-1 bg-white" style={{ backgroundColor: color }}></div>
                <i className="fa-solid fa-star mx-3" style={{ color: color }}></i>
                <div className="w-20 h-1 bg-white" style={{ backgroundColor: color }}></div>
            </div>
        </div>
    )
}
