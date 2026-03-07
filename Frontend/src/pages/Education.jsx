import { motion } from "framer-motion";
import Footer from "../layout/Footer";
import { useEffect } from "react";

const educationData = [
  {
    title: "Master of Computer Applications",
    institution: "Anna University",
    duration: "2024 - 2026",
    description:
      "Master's Degree in Computer Application, Advanced coursework in software development, system design, data structures, cloud computing, and full-stack development. Strengthened practical skills through real-time projects and team-based software engineering work.",
  },
  {
    title: "Bachelor of Computer Applications",
    institution: "Manonmaniam University",
    duration: "2021 - 2024",
    description:
      "Bachelor's Degree in Computer Application, Studied core subjects in computer science, including programming (C, Java, Python), web development (HTML, CSS, JavaScript), and database management. Gained practical experience through projects focused on web and software development.",
  },
  {
    title: "Onlie Learning",
    institution: "YouTube",
    duration: "2021 - Present",
    description:
      "Full-Stack Web Developement, Completed comprehensive online training focused on building modern, responsive web applications. Gained hands-on experience in HTML5, Tailwind CSS, JavaScript, React.js, Node.js, Express.js, and MongoDB. The course emphasized real-world projects, version control with Git/GitHub, and deploying applications using platforms like Netlify and Vercel.",
  },
];

export default function Education() {

  useEffect(() => {
  const container = document.getElementById("content");
  container?.scrollTo({ top: 0, behavior: "instant" });
}, []);

  return (
      <section className="py-20 px-6 lg:px-16 w-full md:mr-20">
        <div className="max-w-4xl mx-auto mb-50">

          <h2 className="text-3xl font-bold mb-12 text-center uppercase bg-linear-to-b from-white via-white to-yellow-500 bg-clip-text text-transparent">
            Education
          </h2>

          <div className="space-y-10">
            {educationData.map((edu, index) => (
              <EducationCard key={index} {...edu} />
            ))}
          </div>

        </div>
        <Footer/>
      </section>

  );
}

function EducationCard({ title, institution, duration, description }) {
  return (
    <div className="relative rounded-xl p-0.5 overflow-hidden w-full">

  {/* Animated Border Beam */}
  <motion.div
    animate={{ rotate: 360 }}
    transition={{ duration: 6, repeat: Infinity, ease: "linear" }}
    className="absolute inset-0 rounded-xl 
    bg-[conic-gradient(from_0deg,transparent_0deg,#facc15_40deg,transparent_180deg)]
    blur-[2px]"
  />
    <motion.div
      whileHover={{ scale: 1.02 }}
      className="relative bg-slate-800 p-6 rounded-xl shadow-lg mx-auto"
    >
      <div className="flex flex-col md:flex-row md:justify-between md:items-center">
        <h3 className="text-xl font-semibold">
          {title}
        </h3>

        <span className="text-sm w-fit bg-slate-700 px-4 py-1 rounded-full mt-2 md:mt-0">
          {duration}
        </span>
      </div>

      <p className="text-yellow-500 mt-2">
        {institution}
      </p>

      <p className="text-gray-400 mt-4">
        {description}
      </p>
    </motion.div>
    </div>
  );
}