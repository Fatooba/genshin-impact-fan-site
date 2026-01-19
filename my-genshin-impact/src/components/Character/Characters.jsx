import React, { useState } from "react";

// Element Icons
import HydroIcon from "../../assets/elements/hydro.webp";
import ElectroIcon from "../../assets/elements/electro.webp";
import PyroIcon from "../../assets/elements/pyro.webp";


// Neuvillette
import NeuvilletteBg from "../../assets/backgrounds/Neuvillette-bg.png";
import NeuvilletteFull from "../../assets/characters/neuvillette-full.webp";
import NeuvilletteCard from "../../assets/cards/neuvillette-card.jpg";

// Raiden
import RaidenBg from "../../assets/backgrounds/raiden-bg.png";
import RaidenFull from "../../assets/characters/raiden-full.webp";
import RaidenCard from "../../assets/cards/raiden-card.jpg";

// Diluc
import DilucBg from "../../assets/backgrounds/diluc-bg.png";
import DilucFull from "../../assets/characters/diluc-full.webp";
import DilucCard from "../../assets/cards/diluc-card.jpg";

// Flins
import FlinsBg from "../../assets/backgrounds/flins-bg.png";
import FlinsFull from "../../assets/characters/flins-full.webp";
import FlinsCard from "../../assets/cards/flins-card.jpg";

// Arlecchino
import ArlecchinoBg from "../../assets/backgrounds/arlecchino-bg.png";
import ArlecchinoFull from "../../assets/characters/arlecchino-full.png";
import ArlecchinoCard from "../../assets/cards/arlecchino-card.jpg";


const characters = [
   {
    id: 1,
    name: "Neuvillette",
    element: "Hydro",
    elementIcon: HydroIcon,
    stars: 5,
    description:"Neuvillette is the Iudex of Fontaine, and the leader of the Marechaussee Phantom. While Neuvillette upholds the rules of the court with utmost reverence, he is quite aloof when dealing with human emotions and often distances himself from the public eye.",
    background: NeuvilletteBg,
    characterImg: NeuvilletteFull,
    cardImg: NeuvilletteCard,
  },
  {
    id: 2,
    name: "Raiden Shogun",
    element: "Electro",
     elementIcon: ElectroIcon,
    stars: 5,
    description:"The Raiden Shogun is comprised of two beings in one body: Ei, the current Electro Archon of Inazuma; and the Shogun, the puppet created by Ei to act as the ruler of Inazuma in her stead.",
    background: RaidenBg,
    characterImg: RaidenFull,
    cardImg: RaidenCard,
  },
  {
    id: 3,
    name: "Diluc",
    element: "Pyro",
     elementIcon: PyroIcon,
    stars: 5,
    description:"Born into the affluent Ragnvindr Clan, Diluc is the current owner of the Dawn Winery and a nobleman of high esteem in Mondstadt. While a past incident caused him to split ways with the Knights of Favonius, he continues to protect Mondstadt in his own way.",
    background: DilucBg,
    characterImg: DilucFull,
    cardImg: DilucCard,
  },
  {
    id: 4,
    name: "Flins",
    element: "Electro",
    elementIcon: ElectroIcon,
    stars: 5,
    description:"A Lightkeeper of Nod-Krai, lone guardian of the lighthouse and graveyard on the Final Night Cemetery. Though appearing enigmatic and cold, he is a cultured and courtly gentleman, and one of the last of the Snowland Fae still in Nod-Krai.",
    background: FlinsBg,
    characterImg: FlinsFull,
    cardImg: FlinsCard,
},
{
    id: 5,
    name: "Arlecchino",
    element: "Pyro",
    elementIcon: PyroIcon,
    stars: 5,
    description: "She is the Fourth of the Eleven Fatui Harbingers and the current head of the House of the Hearth. She is addressed as 'Father' by members of the House, who she calls her 'children'",
    background: ArlecchinoBg,
    characterImg: ArlecchinoFull,
    cardImg: ArlecchinoCard,
},

];


const CharactersSection = () => {
  const [activeChar, setActiveChar] = useState(characters[0]);

  return (
    <section id="characters"
      className="relative min-h-screen overflow-hidden transition-all duration-700"
      style={{
        backgroundImage: `url(${activeChar.background})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      {/* Overlay */}
  <div className="absolute inset-0 bg-black/40 pointer-events-none" />

      {/* Main Content */}
      <div className="relative z-10 flex min-h-screen px-20">

        {/* LEFT SIDE - CHARACTER INFO */}
        <div className="w-1/2 flex flex-col justify-center text-white pr-20">
  
            {/* Name */}
              <h1 className="text-5xl font-cinzel tracking-wide mb-4 text-3d">
                   {activeChar.name}
              </h1>

                {/* Element + Icon */}
                <div className="flex items-center gap-3 mb-3">
                     <img
                         src={activeChar.elementIcon}
                         alt={activeChar.element}
                         className="w-6 h-6"
                      />
                      <span className="text-lg uppercase tracking-widest text-[#f4d58d]">
                              {activeChar.element}
                      </span>
                </div>
               {/* Stars */}
                <div className="flex mb-6">
                     {Array.from({ length: activeChar.stars }).map((_, i) => (
                     <span key={i} className="text-yellow-400 text-xl">★</span>
                      ))}
                </div>

               {/* Description */}
               <p className="max-w-md text-gray-200 leading-relaxed mb-8">
                  {activeChar.description}
               </p>

               {/* Button */}
               <button className="w-fit px-6 py-3 border-2 border-[#f4d58d] text-[#f4d58d] font-cinzel text-sm
                     hover:bg-[#f4d58d] hover:text-black transition-all duration-300 hover:shadow-[0_0_20px_#f4d58d]"
                     onClick={() => {
                                      localStorage.setItem("selectedWeaponType", activeChar.weapon);
                                      document
                                              .getElementById("weapons")
                                              ?.scrollIntoView({ behavior: "smooth" });
                                    }}>
                 View Weapon
               </button>
        </div>


        {/* RIGHT SIDE - CHARACTER IMAGE */}
        <div className="w-1/2 flex items-end justify-center">
          <img
            src={activeChar.characterImg}
            alt={activeChar.name}
            className="h-[90%] object-contain "
          />
        </div>
      </div>

      {/* BOTTOM CHARACTER CARDS */}
      <div className="absolute bottom-8 w-full flex justify-center gap-6 z-20">
        {characters.map((char) => (
          <div
            key={char.id}
            onClick={() => setActiveChar(char)}
            className={`cursor-pointer rounded-xl overflow-hidden transition-all duration-300
              ${
                activeChar.id === char.id
                  ? "scale-110 ring-2 ring-[#f4d58d]"
                  : "opacity-70 hover:opacity-100"
              }`}
          >
            <img
              src={char.cardImg}
              alt={char.name}
              className="w-24 h-32 object-cover"
            />
          </div>
        ))}
      </div>
    </section>
  );
};

export default CharactersSection;

