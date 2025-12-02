import React from 'react'
import { Settings, Bell, User } from 'lucide-react'

const Actions = () => {
  return (
    <div className='text-white/60 space-x-2 rounded-full flex gap-2 scale-85'>
        <Settings size={25} className='bg-white/10 rounded-full w-10 h-10 p-2'/>
        <Bell size={25} className='bg-white/10 rounded-full w-10 h-10 p-2' />
        <User className='bg-white/10 rounded-full w-10 h-10 p-2' />
    </div>
  )
}

export default Actions