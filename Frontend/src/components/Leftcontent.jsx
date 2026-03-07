import { motion } from "framer-motion";
import CircularProgress from "../components/Circleanimation";
import { TiTick } from "react-icons/ti";

export default function Leftcontent({action}) {

  let list=[
   " Responsive UI Frameworks", 
    "Modern Build Tools",
    "Version Control (Git)",
    "MERN Stack Development",
    "REST API Development",
    "Scalable Web Applications",
    "Clean & Maintainable Code"
  ]
  

  return (
    <div className="left-sidebar w-60 bg-[#1a1d24] absolute md:relative lg:block cursor-move z-50">
     <div className="p-6 mt-45 mb-22 "> 
      {/* Info */}
      <div className="mt-8 space-y-3 text-sm">
        <div className="flex justify-between"><p className="text-gray-400">State:</p> <p>Tamil Nadu</p></div>
        <div className="flex justify-between"><p className="text-gray-400">City:</p> <p>Nagercoil</p></div>
        <div className="flex justify-between"><p className="text-gray-400">Age:</p> <p>23</p></div>
      </div>

      <hr className="mt-8 border-gray-500" />

      {/* Languages */}
      <div className="mt-6 grid grid-cols-2 gap-7">
  <CircularProgress percentage={94} label="Tamil" state={action} />
  <CircularProgress percentage={80} label="English" state={action}/>
  </div>

  <hr className="mt-8 border-gray-500" />

      {/* Skills */}
      <div className="mt-8 space-y-4 ">
        <Skill label="HTML" percent="95%" />
        <Skill label="CSS" percent="90%" />
        <Skill label="JavaScript" percent="80%" />
        <Skill label="React" percent="80%" />
        <Skill label="Node.js" percent="70%" />
        <Skill label="MongoDB" percent="75%" />
      </div>
      <hr className="mt-8 border-gray-500" />

      <div className="mt-8 space-y-4 ">
        {list.map((item, index) => (
          <div key={index} className="flex items-center space-x-2">
            <span className="text-yellow-500 text-2xl font-bold"> <TiTick /></span>
            <span className="text-lg">{item}</span>
          </div>
        ))}
      </div>
      <hr className="mt-8 border-gray-500 mb-8" />
  </div>
  </div>
  );
}

function Skill({ label, percent }) {
  return (
    <div className="">
      <div className="flex justify-between text-sm mb-1">
        <span>{label}</span>
        <span>{percent}</span>
      </div>
      <div className="w-full h-2 bg-gray-700 rounded">
        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: percent }}
          transition={{ duration: 1, ease: "easeInOut" }}
          className="h-2 bg-yellow-500 rounded"
        />
      </div>
    </div>
  );
}