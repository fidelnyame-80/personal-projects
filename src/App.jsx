import React from 'react'
import Search from './Components/Search'
import SearchBar from './Components/Search'
import Actions from './Components/Actions'
import Analytics from './Components/Analytics'
import TotalRevenue from './Components/TotalRevenue'
import TotalOrders from './Components/TotalOrders'
import TotalVisitors from './Components/TotalVisitors'
import NetProfit from './Components/NetProfit'
import Orders from './Components/Orders'
import Customers from './Components/Customers'
import IconMenu from './Components/IconMenu'
import Sidebar from './Components/Sidebar'
import Greetings from './Components/Greetings'
import BarChart from './Components/Charts/BarChart'
import PieChart from './Components/Charts/PieChart'

const App = () => {
  return (
    <>
      <div className='relative h-full w-full bg-black text-white'>

        {/* Sidebar.  */}
        <div className='flex'>
          <div className=" left-0 top-0 h-full">
            <Sidebar />
          </div>

          {/* Rest of the components so i don't forget  */}
          <div>

            {/* header */}
            <div className='flex mt-2'>
              <div className='relative scale-85'> <SearchBar /></div>

              <div className='flex space-x-130'>
                <div><p className='text-sm pt-2'>Today, Monday 17 Nov</p></div>
                <div className=''><Actions /></div>
              </div>

            </div>

            {/* greeting and store actions */}
            <div className='flex space-x-130 '>

              <div className='ml-8 mt-1'>
                <Greetings />
              </div>
              <div className='mt-3.5'>
                <Analytics />
              </div>

            </div>

            {/* data stuff (this is the revenue, orders etc) */}
            <div className='flex items-start gap- mt-8 ml-10 place-self-center'>
              <div className="flex space-x-2 space-y-2">
                <div className='space-y-2'>
                  <TotalRevenue />
                  <TotalOrders />
                  </div>
                  <div className='space-y-2'> 
                  <TotalVisitors />
                  <NetProfit />
                </div>
                <BarChart />
              </div>





            </div>

            <div className='flex space-x-2 place-self-center ml-9'>
              <Orders />
              <Customers />
              <PieChart />
            </div>
          </div>

        </div>


      </div>
    </>
  )
}

export default App