import React from 'react'
import { User } from 'lucide-react'

const Customers = () => {
  return (
<>
<div className='relative bg-white/10 shadow-xl flex flex-col space-y-9 rounded-tr-xl rounded-br-xl w-[14rem] h-[12rem] '>
<div>
    <User className='text-white bg-black/35 w-8 px-2 py-2 h-8 rounded-full mx-2 my-2' size={25} />
</div>

<div className='text-white space-y-2'>
    <p className='px-5'> <span className='font-[700] text-[2rem] '>17</span> <span className='text-[1.2rem]'>customers</span></p>
    <p className='px-5 text-sm text-white/60'>17 customers <span className='text-orange-600/70'>are waiting </span>for response</p>
</div>
</div>

</>
)
}

export default Customers