import { TypeAnimation } from "react-type-animation";
import { motion } from "framer-motion";
import MagneticButton from "./MagneticButton";
import { useNavigate } from "react-router-dom";
import hero from '../images/photo-1498050108023-c5249f4df085.jpeg'

export default function Hero() {

  let navi= useNavigate();

  return (
    <div className="mt-20 md:mt-0 relative h-125 flex items-center justify-center text-center rounded-xl overflow-hidden">

      <img
        src={hero}
        className="absolute w-full h-full object-cover opacity-30"
        alt="hero"
      />

      <div className="relative z-10 p-3 ">
        <div className="bg-linear-to-t from-white via-50% via-yellow-500 to-white bg-clip-text text-transparent">
        <h1 className="text-4xl md:text-6xl font-bold">
          Discover My Amazing Art Space!
        </h1>
        </div>

        <div className="mt-4 text-xl">
          <span className="text-yellow-500">I BUILD: </span> <br />
          <TypeAnimation
            sequence={[
              "Web Applications",
              2000,
              "MERN Stack Projects",
              2000,
              "Creative Interfaces",
              2000,
              "Responsive Designs",
              2000,
              "Modern Technologies",
              2000,
            ]}
            repeat={Infinity}
            speed={50}
          />
        </div>

        <div className="mt-8" onClick={()=>navi("/projects")}>
          <MagneticButton>Explore Now</MagneticButton>
        </div>
      </div>
    </div>
  );
}