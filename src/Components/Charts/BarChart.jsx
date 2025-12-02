import React from 'react'
import { ResponsiveBar } from '@nivo/bar'
import ArrowUp from '../arrowup';


const BarChart = () => {
    const data = [
        { day: '1AUG', revenue: 23000 },
        { day: '2AUG', revenue: 10000 },
        { day: '3AUG', revenue: 14867 },
        { day: '4AUG', revenue: 15867 },
        { day: '5AUG', revenue: 14867 },
        { day: '6AUG', revenue: 18867 },
         { day: '7AUG', revenue: 13867 },
    ];

    return (
        <div className='h-72  w-[30rem] bg-white/10 p-3 rounded-tl-xl rounded-tr-xl rounded-br-xl '>
            <div className='flex space-x-50'>
                    <div className='flex space-x-3'>
                <div> <p className='text-white'>Revenue</p></div>
                <div className='text-[0.8rem] pt-1 text-white/40 '><p>This month vs last</p></div>
            </div>
            <div className='transform translate-x-7'><ArrowUp bg='bg-white' textColor='text-black' /></div>
 
            </div>
       
            
            <ResponsiveBar
                theme={{
                    axis: {
                        ticks: {
                            text: {
                                fill: '#62748E',
                            }
                        }
                    }
                }}
                data={data}
                keys={['revenue']}
                indexBy={'day'}
                margin={{ left: 60, bottom: 60, top: 20 }}
                colors={'oklch(70.7% 0.165 254.624)'}
                enableGridX={false}
                enableGridY={false}
                borderRadius={6}
                padding={0.2}
                enableLabel={false}
                axisLeft={{
                    tickSize: 0,
                    tickPadding: -1,
                    min: 0,
                    max: 'auto',
                    tickValues: [0, 5000, 10000, 15000, 20000, 25000],
                    format: (value) => `GHC ${value.toLocaleString()}`,
                }}
                valueScale={{ type: 'linear', min: 0, max: 25000 }}

            />
        </div>
    )
}

export default BarChart