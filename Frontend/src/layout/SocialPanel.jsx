import { Github, Linkedin, Mail } from "lucide-react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";

export default function SocialPanel() {
  let navi=useNavigate();
  return (
    <div className="relative md:fixed md:right-4 -right-5  top-15  md:top-3/5 -translate-y-1/2 md:space-y-4 space-y-8 ">

      <motion.a
        whileHover={{ scale: 1.2 }}
        onClick={()=>{alert("Access Denied: You don’t have permission to view my GitHub repository. Please contact me if you need access. "), navi("/contact")}}
        className="bg-[#1f2937] p-3 rounded-full block cursor-not-allowed"
      >
        <Github size={20} />
      </motion.a>

      <motion.a
        whileHover={{ scale: 1.2 }}
        href="https://www.linkedin.com/in/shajan-r16/"
        target="_blank"
        className="bg-[#1f2937] p-3 rounded-full block"
      >
        <Linkedin size={20} />
      </motion.a>

      <motion.a
        whileHover={{ scale: 1.2 }}
        href="mailto:shajanr16@gmail.com"
        className="bg-yellow-500 text-black p-3 rounded-full block h-fit"
      >
        <Mail size={20} />
      </motion.a>

    </div>
  );
}