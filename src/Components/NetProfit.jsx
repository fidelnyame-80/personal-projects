import React from 'react'
import { ArrowRight, ArrowDownIcon } from 'lucide-react'
import ArrowUp from './arrowup'


const NetProfit = () => {
    return (
        <>
            <div className='relative bg-white/10 shadow-xl rounded-tr-xl rounded-bl-xl rounded-br-xl w-50 h-35 text-white'>
                <div className='flex gap-9 px-2 pt-3 place-self-center'>
                    <div>
                        <p className='text-[0.85rem] '>Net profit</p>
                    </div>
                    <div>
                        <div className='bg-black/40 rounded-full w-8 h-8 transform -translate-y-2 scale-110'>
                            <ArrowRight size={17} strokeWidth={2} className='place-self-center text-white/80 transform translate-y-1.5 rotate-[-60deg]' />
                        </div>

                    </div>


                </div>

                <div className=''>
                    <div className='flex place-self-center gap-2 mt-2'>
                        <div>
                            <p className='font-[700] scale-150 ml-2'>$60.44</p>
                        </div>
                        <div className='flex bg-green-500 w-15 rounded-full text-[0.7rem] text-white/80 px-1 pt-1 scale-70 transform translate-x-2'>
                            <div className='rotate-[180deg]'><ArrowDownIcon strokeWidth={1} size={15} className='transform mt-2' /></div>
                            <div className=''>2.67%</div>

                        </div>
                    </div>
                </div>

                <div className='scale-80 text-gray-500 mt-5 place-self-center'>
                    <p>This month vs last</p>
                </div>

            </div>
        </>
    )
}

export default NetProfit