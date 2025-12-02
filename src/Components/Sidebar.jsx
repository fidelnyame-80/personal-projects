import React from 'react'
import { ChevronsRight, LogOut } from 'lucide-react'
import IconMenu from './IconMenu'

const Sidebar = () => {
    return (
        <>
            <div className='relative bg-white/10 relative w-[3rem] px-2 space-y-50 pt-5 pb-35'>
                <div className='space-y-10'>
                    <ChevronsRight className='text-white  px-1 px-1 rounded-md bg-gray-600/40  ' />


                    <div className='scale-90 mt-6 '>
                        <IconMenu />
                    </div>
                </div>
                <div className='bg-gray-600/40 rounded-md'>
                    <LogOut className='text-white px-1 py-1 scale-110' />
                </div>
            </div>
        </>
    )
}

export default Sidebar