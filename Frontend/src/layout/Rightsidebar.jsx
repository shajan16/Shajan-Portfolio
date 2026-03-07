import React, { useState } from 'react'
import {Menu, X } from "lucide-react"
import Sidebar from './Sidebar'
import SocialPanel from './SocialPanel'

const Rightsidebar = () => {

    let data=location.pathname.split("/")[1]

    let [isOpen, setIsOpen] = useState(false)

  return (
    <>
    <div className={`z-50 w-40 ${!isOpen? 'none':'bg-[#111827]'} md:bg-[#111827] transition-all duration-400 ease-linear fixed md:absolute h-20 md:h-full  ${isOpen ? 'right-0' : '-right-20'} text-gray-200}`}>
      <div className="flex flex-col space-y-6 p-6 ">
        {isOpen ? <X size={30} className='cursor-pointer font-bold' onClick={()=>{setIsOpen(false)}}/> : <Menu size={40} className='cursor-pointer' onClick={()=>{setIsOpen(true)}}/>}
      </div>
      <hr className='hidden md:block'/>

     <p className={` ${isOpen? 'md:hidden' : 'md:block'} hidden md:block text-gray-300 text-2xl p-6 font-bold [writing-mode:vertical-rl] uppercase`}>{data==="" ? "Home" : data}</p>

      {isOpen && <Sidebar action={setIsOpen} />}
      <div className={` ${isOpen? 'opacity-0': 'opacity-100'} hidden md:block transition-all duration-200 ease-in-out`}> <SocialPanel/> </div>
    </div>
    </>
  )
}

export default Rightsidebar