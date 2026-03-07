import { motion } from "framer-motion";
import Hero from "../components/Hero";
import StatsRow from "../components/StatsRow";
import Services from "./Services";
import { useEffect } from "react";

export default function Home() {
  useEffect(() => {
  const container = document.getElementById("content");
  container?.scrollTo({ top: 0, behavior: "instant" });
}, []);
  
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="w-full md:mr-18"
    >
      <Hero />
      <StatsRow />
      <Services />
    </motion.div>
  );
}