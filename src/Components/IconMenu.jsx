import React from 'react'
import { PieChart, Clipboard, LayoutGrid, Users, Presentation, MessageCircle, Icon  } from 'lucide-react';
import { useState } from 'react';

const IconMenu = () => {
    const icons = [
  PieChart,  Clipboard,  LayoutGrid,  Users,  Presentation,  MessageCircle
];
const [setIcon, setActiveIcon] = useState(PieChart)


  return (
<>
<div className='space-y-4 '>
    {icons.map((Icon)=>(
        <Icon 
        key={Icon}
        onClick={()=>setActiveIcon(Icon)}
        className={`${setIcon === Icon ? 'bg-white text-black rounded-md' : ' text-white'} px-1 py-1 rounded-full scale-130`} />
           

    ))}
</div>
</>
)
}

export default IconMenu