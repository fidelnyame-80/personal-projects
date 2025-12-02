import React from 'react'

const Navbar = () => {
    const menuItems  = ["Home", "Gallery", "Contests", "Profile"]
  return (
    <div className=' rounded-md font-[Orbitron] '>
        <div className='gap-30 text-white flex border border-1 place-self-center px-50 mt-5 py-2'>
            {menuItems.map((item)=>(
                <p
                key={item}
                className=''
                >
                {item}
                </p>
            ))}
        </div>
        
    </div>
  )
}

export default Navbar