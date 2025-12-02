import React from 'react'
import { ChevronDown,Calendar } from 'lucide-react'

const Analytics = () => {
  return (
    <div className='relative flex space-x-3'>
        <button className='flex bg-white/10 text-sm pl-4 py-1 text-white/60 w-30 h-8 rounded-xl'>
            <span className='text-md'>This month</span>
             <span className=''><ChevronDown className='' /> </span>
        </button>
        <div className='mt-1'> <Calendar className='text-white/60' size={20}/></div>
    </div>
  )
}

export default Analytics