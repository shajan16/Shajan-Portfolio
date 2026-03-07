import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import Footer from "../layout/Footer";

export default function Contact() {

  useEffect(() => {
  const container = document.getElementById("content");
  container?.scrollTo({ top: 0, behavior: "instant" });
}, []);


  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  const sendToWhatsApp = (e) => {
    e.preventDefault();


  if (!emailRegex.test(email)) {
    alert("Please enter a valid email address");
    return;
  }

    const phoneNumber = "919345476559"; 

    const text = `Hello, my name is ${name}%0AEmail: ${email}%0AMessage: ${message}`;

    const url = `https://wa.me/${phoneNumber}?text=${text}`;

    window.open(url, "_blank");
  };

  return (
    <div className="md:ml-15 md:mt-15 mt-25">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-3xl mx-auto mb-50"
      >
        <h2 className="text-3xl font-bold mb-8 text-center uppercase bg-linear-to-b from-white via-white to-yellow-500 bg-clip-text text-transparent">
          Contact Me
        </h2>

        <div className="relative p-0.5 rounded-xl overflow-hidden">

          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 6, repeat: Infinity, ease: "linear" }}
            className="absolute inset-0 rounded-xl 
            bg-[conic-gradient(from_0deg,transparent_0deg,#facc15_40deg,transparent_90deg)]
            blur-[2px]"
          />

          <form
            onSubmit={sendToWhatsApp}
            className="relative space-y-6 bg-[#1f2937] p-8 rounded-xl shadow-xl"
          >

            <input
              type="text"
              placeholder="Your Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full p-3 bg-[#111827] rounded outline-none focus:ring-2 focus:ring-yellow-500"
              required
            />

            <input
              type="email"
              placeholder="Your Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full p-3 bg-[#111827] rounded outline-none focus:ring-2 focus:ring-yellow-500"
              required
            />

            <textarea
              rows="5"
              placeholder="Your Message"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              className="w-full p-3 bg-[#111827] rounded outline-none focus:ring-2 focus:ring-yellow-500"
              required
            />

            <button className="w-full py-3 bg-yellow-500 text-black rounded-lg font-semibold hover:bg-yellow-400 transition">
              Send Message
            </button>

          </form>

        </div>
      </motion.div>

      <Footer />
    </div>
  );
}