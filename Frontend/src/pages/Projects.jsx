import { motion } from "framer-motion";
import Footer from "../layout/Footer";
import { useEffect } from "react";
import twitter from '../images/file_00000000e09471fab15bfa073f0c5bd5.png'
import fournine from '../images/Screenshot 2026-03-06 at 5.09.53 PM.png'
import port from '../images/Screenshot 2026-03-06 at 5.07.50 PM.png'
import ai from '../images/Screenshot 2026-03-06 at 5.18.08 PM.png'
import learning from '../images/Screenshot 2026-03-06 at 5.16.38 PM.png'

const projects = [
  {
    title: "Twitter Clone",
    description:
      "Full-stack Twitter clone with authentication and real-time updates.",
    image:
      twitter,
      link:"https://twitter-3hwv.onrender.com/"
  },
  {
    title: "E-Commerce Platform",
    description:
      "Complete shopping system with cart and payment integration.",
    image:
      fournine,
      link:"https://fournine.onrender.com/"
  },
  {
    title: "Portfolio Website",
    description:
      "Fully animated modern portfolio with smooth UI effects.",
    image:
      port,
      link:""
  },
  {
    title: "AI Assistant",
    description:
      "Interactive AI assistant developed with React frontend technology.",
    image:
      ai,
      link:"https://strikexai.netlify.app/"
  },
  {
    title: "E-Learning Platform",
    description:
      "Online learning platform created using MERN stack technologies.",
    image:
      learning,
      link:"https://technexuslearning.onrender.com/"
  },
];

export default function Projects() {

  useEffect(() => {
  const container = document.getElementById("content");
  container?.scrollTo({ top: 0, behavior: "instant" });
}, []);
  
  return (
    <>
      <section className="py-20 px-6 lg:px-16 w-full md:mr-18">
        <div className="max-w-6xl mx-auto mb-50">

          <h2 className="text-3xl font-bold mb-12 text-center uppercase bg-linear-to-b from-white via-white to-yellow-500 bg-clip-text text-transparent">
            My Projects
          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 space-y-5">
            {projects.map((project, index) => (
              <ProjectCard key={index} {...project} />
            ))}
          </div>

        </div>
        <Footer/>
      </section>
      
    </>
  );
}

function ProjectCard({ title, description, image, link }) {
  return (
    <motion.div
      whileHover={{ scale: 1.05 }}
      className="bg-slate-800 rounded-xl overflow-hidden shadow-xl"
    >
      <img
        src={image}
        alt={title}
        className="h-48 w-full object-cover"
      />

      <div className="p-6">
        <h3 className="text-xl font-semibold mb-2">
          {title}
        </h3>
        <p className="text-gray-400">{description}</p>

        <a href={link} target="_blank" className="mt-4 text-yellow-500 hover:underline">
          View Project →
        </a>
      </div>
    </motion.div>
  );
}