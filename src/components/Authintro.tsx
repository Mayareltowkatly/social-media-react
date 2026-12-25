import React from 'react'
import welcomIm from '../assets/ROUTE Posts Waving Welcome.png'
export default function Authintro() {
  return (
    <>
     <section className="w-full max-w-xl space-y-6">
        <div>
          <img src={welcomIm} alt='Route Posts welcome' className='-translate-y-10'/>
          <h6 className='text-gray-500 text-center'>Egypt's Leanding IT Training Center Since 2012</h6>
        </div>
        <div>
        </div>
    </section>
    </>
  )
}
