import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import Footer from "../layout/Footer";


const services = [
  {
    title: "Web Development",
    description:
      "Building responsive and dynamic web applications using modern technologies, including the MERN stack.",
  },
  {
    title: "UI/UX Design",
    description:
      "Designing clean, user-focused and responsive interfaces. Creating engaging user experiences with attention to detail.",
  },
  {
    title: "API Development",
    description:
      "Secure REST API development with authentication & optimization. Integrating third-party services and ensuring scalability.",
  },
  {
    title: "Mobile App Development",
    description:
      "Creating cross-platform mobile applications using React Native. Delivering seamless user experiences on both iOS and Android.",
  },
  {
    title: "Editing",
    description:"Professional video editing services for various projects. Enhancing visual storytelling with creative editing techniques and post-production work.",
  },
  {
    title: "Photography",
    description:
      "Capturing stunning visuals with a keen eye for composition and lighting. Offering professional photography services for various occasions.",
  },
];

export default function Services() {

  return (
    <div>
      <section className="py-20 px-6 lg:px-16">
        <div className="max-w-6xl mx-auto">

          {/* Section Title */}
          <h2 className="text-3xl font-bold mb-12 text-center uppercase bg-linear-to-b from-white via-white to-yellow-500 bg-clip-text text-transparent">
            My Services
          </h2>

          {/* Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
            {services.map((service, index) => (
              <ServiceCard key={index} {...service} />
            ))}
          </div>

        </div>
      </section>
      <Footer/>
      </div>

  );
}

function ServiceCard({ title, description }) {

  let navi= useNavigate();

  return (
    <div className="relative rounded-xl p-0.5 overflow-hidden">

  {/* Animated Border Beam */}
  <motion.div
    animate={{ rotate: 360 }}
    transition={{ duration: 6, repeat: Infinity, ease: "linear" }}
    className="absolute inset-0 rounded-xl 
    bg-[conic-gradient(from_0deg,transparent_0deg,#facc15_40deg,transparent_80deg)]
    blur-[2px]"
  />

  {/* Card Content */}
  <motion.div
    whileHover={{ scale: 1.05 }}
    transition={{ type: "spring", stiffness: 200 }}
    className="relative bg-slate-800 p-6 rounded-xl shadow-lg"
  >
    <h3 className="text-xl font-semibold mb-4">{title}</h3>

    <p className="text-gray-400">
      {description}
    </p>

    <button
      className="mt-4 text-yellow-400 hover:text-yellow-300 transition hover:underline"
      onClick={() => navi("/contact")}
    >
      Order Now →
    </button>

  </motion.div>

</div>
  );
}