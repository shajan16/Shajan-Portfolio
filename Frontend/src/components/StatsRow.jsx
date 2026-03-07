import { motion } from "framer-motion";
import CountUp from "react-countup";

export default function StatsRow() {
  const stats = [
    { number: 3, label: "Years Experience", suffix: "+" },
    { number: 20, label: "Projects Completed", suffix: "+" },
    { number: 5, label: "Happy Clients", suffix: "+" },
    { number: 2, label: "Awards", suffix: "+" },
  ];

  return (
    <div className="bg-[#111827] py-12 mt-10 rounded-xl">
      <div className="grid grid-cols-2 md:grid-cols-4 text-center gap-6">
        {stats.map((item, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl font-bold text-yellow-500">
              <CountUp
                start={0}
                end={item.number}
                duration={3}
                suffix={item.suffix}
                enableScrollSpy
              />
            </h2>

            <p className="text-gray-400 text-sm mt-2">
              {item.label}
            </p>
          </motion.div>
        ))}
      </div>
    </div>
  );
}