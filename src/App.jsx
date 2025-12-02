import React from 'react'
import Navbar from './Components/Navbar'
import Introduction from './Components/Introduction'
import Body from './Components/Body'
import Icons from './Components/Icons'
import End from './Components/End'

const App = () => {
  return (
   <>
   <div className=''>
    <Navbar />
    <Introduction />
    <Body />
    <Icons />
    <End />
   </div>
   </>
  )
}

export default App