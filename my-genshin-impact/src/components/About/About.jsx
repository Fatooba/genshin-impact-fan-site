import React from "react";

// Icons (you can replace with images later if you want)
import { FaReact, FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";
import { SiTailwindcss, SiVite } from "react-icons/si";

const About = () => {
  return (
    <section
      id="about"
      className="relative bg-[#0B1E4A]
                 text-white py-24 px-6"
    >
      {/* Glow background */}
      <div className="absolute inset-0 ]" />

      <div className="relative z-10 max-w-6xl mx-auto">

        {/* TITLE */}
        <div className="text-center mb-20">
          <h2 className="text-6xl font-cinzel font-bold text-white text-3d
                         drop-shadow-[0_0_25px_#7AA2FF]">
            About
          </h2>
          <p className="text-gray-400 mt-4 max-w-2xl mx-auto">
            A fan-made tribute inspired by the world of Teyvat,
            crafted with passion for design and frontend development.
          </p>
        </div>

        {/* GRID */}
        <div className="grid md:grid-cols-3 gap-10">

          {/* ABOUT PROJECT */}
          <div className="bg-[#120b25] rounded-2xl p-8 border border-[#f4d58d]/20
                          hover:border-[#f4d58d]/40 transition-all">
            <h3 className="text-2xl font-cinzel mb-4 text-white text-3d">
              The Project
            </h3>
            <p className="text-gray-300 leading-relaxed text-sm">
              This is a fan-made Genshin Impact website, created solely for learning and practicing web development skills, with some aesthetic inspiration.
              Of course, there are a lot of characters and weapons, which made it nearly impossible to include them all. So, I ended up adding just my favorite characters and some weapons randomly
            </p>
          </div>

          {/* ABOUT YOU */}
          <div className="bg-[#120b25] rounded-2xl p-8 border border-[#f4d58d]/20
                          hover:border-[#f4d58d]/40 transition-all">
            <h3 className="text-2xl font-cinzel mb-4 text-white text-3d">
              The Creator
            </h3>
            <p className="text-gray-300 leading-relaxed text-sm">
              Hi, I’m <span className="text-white text-3d font-semibold">Fatooba Rind</span>,
              a Software Engineering student, and I wanted to create something unique using ReactJS, Tailwind CSS, and Framer Motion. While looking for a project idea to practice these skills, I decided to make a website for my favorite game.
            </p>
          </div>

          {/* TECH STACK */}
          <div className="bg-[#120b25] rounded-2xl p-8 border border-[#f4d58d]/20
                          hover:border-[#f4d58d]/40 transition-all">
            <h3 className="text-2xl font-cinzel mb-4 text-white text-3d">
              Tech Stack
            </h3>

            <div className="grid grid-cols-2 gap-4 text-sm">
              <div className="flex items-center gap-3">
                <FaReact className="text-cyan-400 text-xl" />
                React
              </div>

              <div className="flex items-center gap-3">
                <SiTailwindcss className="text-sky-400 text-xl" />
                Tailwind CSS
              </div>

              <div className="flex items-center gap-3">
                <SiVite className="text-purple-400 text-xl" />
                Vite
              </div>

              <div className="flex items-center gap-3">
                ✨
                Framer Motion
              </div>
            </div>
          </div>
        </div>

        {/* CONTACT */}
        <div className="mt-24 text-center">
          <h3 className="text-3xl font-cinzel mb-6 text-white text-3d">
            Get in Touch
          </h3>

          <div className="flex justify-center gap-8 text-2xl">
            <a
              href="#"
              className="hover:text-[#7AA2FF] transition-all
                         hover:drop-shadow-[0_0_15px_#7AA2FF]"
            >
              <FaGithub />
            </a>

            <a
              href="#"
              className="hover:text-[#7AA2FF] transition-all
                         hover:drop-shadow-[0_0_15px_#7AA2FF]"
            >
              <FaLinkedin />
            </a>

            <a
              href="#"
              className="hover:text-[#7AA2FF] transition-all
                         hover:drop-shadow-[0_0_15px_#7AA2FF]"
            >
              <FaEnvelope />
            </a>
          </div>
        </div>

      </div>
    </section>
  );
};

export default About;
