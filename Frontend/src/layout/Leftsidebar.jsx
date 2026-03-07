import Leftcontent from "../components/Leftcontent";
import { Instagram, Facebook, MessageCircle, X } from "lucide-react";
import { motion } from "framer-motion";
import { useState } from "react";
import shajan from '../images/Picsart_25-08-13_08-19-20-325.jpg'


export default function Leftsidebar() {

  let [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <>
    <div>
      {/* Mobile Profile */}
       <div className="absolute top-0 left-0 bg-[#111827] w-full z-50 p-5 block md:hidden">
        <div className="flex items-center gap-3">
        <img src={shajan}
        className="w-12 h-12 rounded-full cursor-pointer border-4 border-yellow-500"
        onClick={() => setIsMobileMenuOpen(true)}
        />
        <h1 className="text-2xl font-bold uppercase bg-linear-to-b from-white via-white to-yellow-500 bg-clip-text text-transparent">
  Shajan.r
</h1>
        </div>
       </div>
    <div className={` ${isMobileMenuOpen ? 'ml-0' : '-ml-100'} md:ml-0 z-50 transition-all duration-700 ease-linear`}>
    <div className="w-60 bg-[#111827]  fixed p-4 z-100 ">

      {/* Profile */}
      <div className="text-center">
        <div>
          {isMobileMenuOpen && (
            <X
              size={30}
              className="absolute top-4 right-4 cursor-pointer text-gray-300"
              onClick={() => setIsMobileMenuOpen(false)}
            />
          )}
        </div>
        <img
          src={shajan}
          className="w-28 h-28 mx-auto rounded-full border-4 border-yellow-500"
        />
        <h2 className="mt-4 font-bold text-lg">SHAJAN</h2>
        <p className="text-gray-400 text-sm uppercase">MERN Stack Developer</p>
      </div>

    </div>
      {/* Content */}
      <Leftcontent action={isMobileMenuOpen}/>
      <div> 
        <Bottomcontent/>
      </div>
    </div>
    </div>
    </>
  );
}


 function Bottomcontent(){
  return(
  <div className="w-60 bg-[#111827] absolute p-8 lg:block z-100 bottom-0 space-y-4">
    <div className="flex gap-4">
     <motion.a
        whileHover={{ scale: 1.2 }}
        href="https://www.facebook.com/shajan.strikes.1/"
        target="_blank"
        className="bg-[#1f2937] p-3 rounded-full block"
      >
        <Facebook/>
      </motion.a>

      <motion.a
        whileHover={{ scale: 1.2 }}
        href="https://www.instagram.com/_.strikex.x._/"
        target="_blank"
        className="bg-[#1f2937] p-3 rounded-full block"
      >
        <Instagram/>
      </motion.a>

      <motion.a
      whileHover={{ scale: 1.2 }}
      href="https://wa.me/919345476559"
      target="_blank"
      rel="noopener noreferrer"
      className="bg-[#1f2937] p-3 rounded-full block"
    >
  <MessageCircle />
</motion.a>
      </div>
   </div>
  )
}