import React from 'react'
import { useEffect } from 'react';

export default function NotFound() {
     useEffect(() => {
        document.title = "404";
      }, []);
    return (
        <div className='min-h-screen bg-blue-200 flex flex-col items-center justify-center'>
            <h1>404</h1>
            <h2>Not Found</h2>
        </div>
    )
}
