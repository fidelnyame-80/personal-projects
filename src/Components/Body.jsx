import React from 'react'
import Images from '../assets/Images'


const Body = () => {
  return (
    <div className='relative border border-[white]  border-1 w-[60rem] place-self-center h-[40rem] mx-10 mt-10 rounded-xl'>
        <img src={Images.cyberpunk2} alt="cyberpunk" className='object-cover rounded-tl-xl rounded-tr-xl '/>
        <div className='absolute py-5 border border-t-0 border-l-0 rounded-br-xl bg-stone-900 top-0 text-white w-90 text-sm px-5 rounded-tl-xl font-[Creepster]  '>
            It's a gallery with unique pixel imagines and pixel GIF which you can buy and use in your projects!
            <span className='block mt-1'>Moreover, if you are an artist you can become an author and earn a great deal!</span>
        </div>
        <div className='absolute top-10 left-110 px-2 py-1 bg-white text-black font-[Orbitron] '>
            become an author
        </div>
        
        <div className='absolute top-10 font-[Orbitron] left-[45rem] px-5 py-1 bg-black text-white border border-white'>
            go to gallery
        </div>
    </div>
  )
}

export default Body