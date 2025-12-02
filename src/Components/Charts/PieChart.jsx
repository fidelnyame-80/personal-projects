import React from 'react'
import { ResponsivePie } from '@nivo/pie'
import ArrowUp from '../arrowup'

const PieChart = () => {
    const data = [
        { id: 'macbook', label: 'Apple MacBook Air', value: 25 },
        { id: 'watch', label: 'Apple Watch Series 9', value: 25 },
        { id: 'jbl', label: 'Acoustics JBL Charge 5', value: 25 },
        { id: 'divoom', label: 'Acoustics Divoom Songbird-HQ', value: 13 },
        { id: 'airpods', label: 'Apple Airpods Pro 2', value: 12 }
    ]
    return (
        <div className='w-[27rem] h-48 bg-white/10 rounded-tr-xl rounded-br-xl rounded-bl-xl '>
            <div className='flex space-x-5 pt-4 px-2  '>
                <div className='flex space-x-3'>
                    <div> <p className='text-white'>Sales by Category</p></div>
                    <div className='text-[0.8rem] pt-1 text-white/40 '><p>This month vs last</p></div>
                </div>
                <div className='transform translate-x-'><ArrowUp bg='bg-white' textColor='text-black' /></div>

            </div>
            <ResponsivePie
            
                data={data}
                margin={{ top: 10, right: 160, bottom: 70, left: 1 }}
                innerRadius={0.5}
                colors={['#FFB93B', '#51A2FF', '#FFDF20', '#FFA2A2', '#7BF1A8']}
                enableArcLabels={true}
                arcLabel={(label) => `${label.value.toLocaleString()}%`}
                arcLabelsTextColor={"#ffffff"}
                enableArcLinkLabels={false}

                legends={[{
                    anchor: 'bottom',
                    direction: 'column',
                    justify: false,
                    itemTextColor: '#fff',
                    symbolSize: 6,
                    symbolShape: 'circle',
                    itemHeight: 20,
                    itemWidth: 260,
                    translateX: 210,
                    translateY: -20

                }]}

            />
        </div>
    )
}

export default PieChart