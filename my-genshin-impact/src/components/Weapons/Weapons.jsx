import React, { useState } from "react";
import WeaponsBg from "../../assets/backgrounds/weapons-bg.png";


import Engulfing from "../../assets/weapon/engulfing-lightning.webp";
import Aqua from "../../assets/weapon/aqua-simulacra.webp";
import Mistsplitter from "../../assets/weapon/mistsplitter.webp";
import WolfGravestone from "../../assets/weapon/wolfs-gravestone.webp";
import EternalFlow from "../../assets/weapon/tome-of-the-eternal-flow.webp";


export const weapons = [
  {
    id: 1,
    name: "Engulfing Lightning",
    type: "Polearm",
    rarity: 5,
    description: "A polearm that symbolizes eternity and the Electro Archon.",
    image: Engulfing,
  },
  {
    id: 2,
    name: "Aqua Simulacra",
    type: "Bow",
    rarity: 5,
    description: "A mysterious bow that reflects deep oceanic light.",
    image: Aqua,
  },
  {
    id: 3,
    name: "Mistsplitter Reforged",
    type: "Sword",
    rarity: 5,
    description: "A sword that shines with the power of lightning.",
    image: Mistsplitter,
  },
  {
    id: 4,
    name: "Wolf's Gravestone",
    type: "Claymore",
    rarity: 5,
    description: "A claymore once wielded by the Knight of Boreas.",
    image: WolfGravestone,
  },
  {
    id: 5,
    name: "Tome of the Eternal Flow",
    type: "Catalyst",
    rarity: 5,
    description:
      "A mysterious tome that embodies the endless flow of justice and the boundless power of Hydro.",
    image: EternalFlow,
  },
];


const weaponTypes = ["All", "Sword", "Claymore", "Polearm", "Bow", "Catalyst"];

const Weapons = () => {
  const [activeType, setActiveType] = useState("All");

  const filteredWeapons =
    activeType === "All"
      ? weapons
      : weapons.filter((weapon) => weapon.type === activeType);

  return (
    <section id="weapons"
  className="py-16 text-white bg-cover bg-center bg-no-repeat"
  style={{
    backgroundImage: `url(${WeaponsBg})`,
  }}
>
      <div className="container mx-auto px-4">

        {/* Title */}
        <div className="text-center mb-10 mt-10 ">
          <h2 className="text-6xl  font-cinzel font-bold text-white title-3d">
            Weapons Arsenal
          </h2>
          <p className="text-white mt-2">
            Discover legendary weapons of Teyvat
          </p>
        </div>

        {/* Filter Buttons */}
        <div className="flex flex-wrap justify-center gap-4 mb-12 ">
          {weaponTypes.map((type) => (
            <button
              key={type}
              onClick={() => setActiveType(type)}
              className={`px-5 py-2 rounded-full border transition-all
                ${
                  activeType === type
                    ? "bg-[#f4d58d] border-[#f4d58d] text-black"
                    : "border-[#f4d58d] hover:border-[#f4d58d] "
                }`}
            >
              {type}
            </button>
          ))}
        </div>

        {/* Weapons Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {filteredWeapons.map((weapon) => (
            <div
              key={weapon.id}
              className="bg-[#122A5E] backdrop-blur-md rounded-xl p-5 text-center
                         hover:scale-105 transition-transform duration-300
                         hover:-translate-y-2 hover:shadow-[0_0_40px_rgba(244,213,141,0.35)]"
            >
              <img
                src={weapon.image}
                alt={weapon.name}
                className="h-40 mx-auto object-contain"
              />

              <h3 className="mt-4 text-lg font-semibold">
                {weapon.name}
              </h3>

              {/* Rarity */}
              <div className="flex justify-center mt-1">
                {Array.from({ length: weapon.rarity }).map((_, i) => (
                  <span key={i} className="text-yellow-400">★</span>
                ))}
              </div>

              <p className="text-sm text-gray-400 mt-2">
                {weapon.description}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Weapons;
