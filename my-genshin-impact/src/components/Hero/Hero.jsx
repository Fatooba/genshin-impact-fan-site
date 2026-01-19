import React, { useEffect } from "react";
import { motion, useScroll, useTransform, useAnimation  } from "framer-motion";


// character images
import Neuvillette from "../../assets/characters/Neuvillette.png";
import Raiden from "../../assets/characters/Raiden.png";
import Flins from "../../assets/characters/Flins.png";


const Hero = () => {
   
  const controls = useAnimation();
  const { scrollY } = useScroll();

  useEffect(() => {
    return scrollY.on("change", (latest) => {
      if (latest > 10) { // slightest scroll
        controls.start({ opacity: 1, y: 0 });
      }
    });
  }, [scrollY, controls]);

  const fadeInOnScroll = {
    initial: { opacity: 0, y: 50 },
    animate: controls,
    transition: { duration: 1.2, ease: "easeOut" },
  };

  return (
    <section id="home" className="relative pt-[72px] min-h-[calc(100vh-72px)] min-h-screen overflow-hidden flex items-center justify-center
      bg-[#a2d2ff]">

      {/* Background Title */}
    <motion.h1 
       initial={{ opacity: 0, scale: 0.70, x: "-50%", y: "-50%",  rotateX: 25,}}
       animate={{ opacity: 1, scale: 1, x: "-50%", y: "-50%",  rotateX: 0,}}
       transition={{ duration: 1.5, ease: "easeOut" }}
       className="absolute top-1/2 left-1/2
                     
                      font-cinzel
                      tracking-widest select-none
                      text-[#0B1E4A]
                      text-center
                      [-webkit-text-stroke:3px_#0B1E4A] bottom-[50px]
                      drop-shadow-[0_60px_120px_rgba(11,30,74,0.35)]
                      blur-[1.5px];
"

                      style={{
                              perspective: "1200px",
                              transformStyle: "preserve-3d",
                              textShadow: `
                                         0 2px 0 #0B1E4A,
                                         0 4px 0 #0B1E4A,
                                         0 6px 0 #0B1E4A,
                                         0 12px 30px rgba(11,30,74,0.35)
                                          `,
                                        }}


      >
            <span className="block text-[7rem] md:text-[9rem] lg:text-[14rem] leading-[0.75] text-3d" >
                 GENSHIN
            </span>
            <span className="block text-[6rem] md:text-[8rem] lg:text-[13rem] leading-[0.75] text-3d" >
                 IMPACT
            </span>
    </motion.h1>


      {/* Characters Wrapper */}
      <div className="relative w-full max-w-9xl h-[100vh]">

        {/* Center Character */}
    <div className="absolute left-1/2 -translate-x-[45%] bottom-[-35px]
             h-[110%] z-20 group pointer-events-auto">
              {/* Neuvillette Image (UNCHANGED SIZE) */}
              <img
                 src={Neuvillette}
                 alt="Neuvillette"
                 className="h-full w-auto"
              />

      {/* Explore Character Button */}
      <button className="absolute left-1/2 -translate-x-[55%] top-80
               opacity-0 group-hover:opacity-100
               translate-y-4 group-hover:translate-y-0
               transition-all duration-300 ease-out
               px-14 py-1 rounded-full
               bg-[#0B1E4A]/90 text-white font-cinzel text-sm
               tracking-widest
               backdrop-blur-md
               border border-white/20
               shadow-[0_0_20px_rgba(142,162,255,0.6)]
               hover:shadow-[0_0_35px_rgba(142,162,255,0.9)]"
      >
        EXPLORE CHARACTERS
      </button>
    </div>


        {/* Left Character */}
        <motion.img
          src={Raiden}
          alt="Raiden Shogun"
          className="absolute left-80 bottom-0
            h-[85%] z-10 bottom-[45px]
            "
          {...fadeInOnScroll}
        />

        {/* Right Character */}
        <motion.img
          src={Flins}
          alt="Flins"
          className="absolute right-60 bottom-0
            h-[75%] z-10 bottom-[60px]"
          {...fadeInOnScroll}
        />
      </div>
    </section>
  );
};

export default Hero;
