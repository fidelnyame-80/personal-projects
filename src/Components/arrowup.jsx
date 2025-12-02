import React from 'react'
import { ArrowRight, ArrowDownIcon } from 'lucide-react'

const ArrowUp = ({bg,textColor}) => {
    return (
        <>
            <div className= {`${bg} rounded-full w-8 h-8 transform -translate-y-2 scale-100 relative`}>
                <ArrowRight size={17} strokeWidth={2} className={`${textColor} place-self-center  transform translate-y-1.5 rotate-[-50deg]`}/>
            </div>
        </>
    )
}

export default ArrowUp