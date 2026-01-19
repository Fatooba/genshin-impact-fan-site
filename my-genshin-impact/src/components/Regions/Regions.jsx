import React, { useState } from "react";


// Region maps
import MondstadtMap from "../../assets/maps/mondstadt-map.webp"; //Anemo
import FontaineMap from "../../assets/maps/fontaine-map.webp";
import PalaceSnezhnayaMap from "../../assets/maps/palace-in-snezhnaya-map.webp"; //Cyro
import LiyueMap from "../../assets/maps/liyue-map.webp";  //Geo
import InazumaMap from "../../assets/maps/inazuma-map.webp"; //Electro
import NodKraiMap from "../../assets/maps/nod-krai-map.webp";
import NatlanMap from "../../assets/maps/natlan-map.webp";
import KhaenriMap from "../../assets/maps/fall-of-khaenri-map.webp";
import SumeruMap from "../../assets/maps/sumeru-map.webp";



const regions = [
  {
    id: 0,
    name: "Mondstadt",
    description: "Mondstadt is one of the seven nations of Teyvat and one of the major regions in Genshin Impact. It is the first nation in which the Traveler starts to look for their lost sibling. It is the nation that worships Barbatos, the Anemo Archon and God of Freedom.",
    map: MondstadtMap,
  },
   {
    id: 1,
    name: "Fontaine",
    description: "Fontaine is one of the seven nations of Teyvat and one of the major regions in Genshin Impact. It is the nation that worshipped Focalors, the Hydro Archon and God of Justice. Archon Quest Chapter IV takes place in this region.",
    map: FontaineMap,
  },
   {
    id: 2,
    name: "PalaceSnezhnaya",
    description: "Snezhnaya (Russian: Снежная Snezhnaya) is one of the seven nations of Teyvat and one of the major regions in Genshin Impact. It is the nation that worships the Tsaritsa, the Cryo Archon. The Fatui, a military force under her control, is particularly notorious for their diehard devotion and their unscrupulous methods in enacting her will. The autonomous region Nod-Krai is located at the southernmost part of Snezhnaya. Archon Quest Chapter VI takes place in this region.",
    map: PalaceSnezhnayaMap,
  },
  {
    id: 3,
    name: "Liyue",
    description: "Liyue (Chinese: 璃月 Líyuè) is one of the seven nations of Teyvat and one of the major regions in Genshin Impact. It is the nation that worships Rex Lapis, the Geo Archon and God of Contracts. Archon Quest Chapter I takes place in this region.",
    map: LiyueMap,
  },
  {
    id: 4,
    name: "Inazuma",
    description: "Inazuma (Japanese: 稲妻 Inazuma) is one of the seven nations of Teyvat and one of the major regions in Genshin Impact. It is an archipelagic region that worships Raiden Shogun, the Electro Archon and God of Eternity — who is also the leader of its governing body, the Inazuma Shogunate. Inazuma is located approximately 4 km southeast from Liyue Harbor and closely neighbors the Dark Sea.[2] Archon Quest Chapter II takes place in this region.",
    map: InazumaMap,
  },
  {
  id: 5,
  name: "Nod-Krai",
  description: "Nod-Krai, also known as the borderlands, is an autonomous region located on the edge of Teyvat in the southernmost part of Snezhnaya,[2] and one of the major regions in Genshin Impact. People from all over Teyvat congregate in Nod-Krai, leading to the region gaining the reputation of being an 'Elysium.' Nod-Krai has a deep connection to the Three Moons that once existed above Teyvat, and the Frostmoon Scions, the indigenous people of Nod-Krai, worship the Moon Goddess Kuutar, also known as the former Fatui Harbinger Columbina. The Archon Quest Song of the Welkin Moon takes place in this region",
  map: NodKraiMap,
},
{
  id: 6,
  name: "Natlan",
  description: "Natlan is one of the seven nations of Teyvat and one of the major regions in Genshin Impact. It is the nation led by Mavuika, the Pyro Archon and God of War. Archon Quest Chapter V takes place in this region.",
  map: NatlanMap,
},
{
  id: 7,
  name: "Khaenri'ah",
  description: "Khaenri'ah, also known as the Kingdom of Khaenri'ah or Dahri, is a subterranean region that is not under the purview of The Seven. It was once ruled by the Crimson Moon Dynasty, then by the Eclipse Dynasty.",
  map: KhaenriMap,
},
{
  id: 8,
  name: "Sumeru",
  description:"Sumeru is one of the seven nations of Teyvat and one of the major regions in Genshin Impact. It is the nation that worships Lesser Lord Kusanali, the Dendro Archon and God of Wisdom. It is renowned as Teyvat's center of learning for housing the Sumeru Akademiya.",
  map: SumeruMap,
},

 
];



const RegionsSection = () => {
  const [index, setIndex] = useState(0);

  const prevRegion = () => {
    setIndex((prev) => (prev === 0 ? regions.length - 1 : prev - 1));
  };

  const nextRegion = () => {
    setIndex((prev) => (prev === regions.length - 1 ? 0 : prev + 1));
  };

  const activeRegion = regions[index];

  return (
    <section id="regions"
      className="relative min-h-screen transition-all duration-700"
      style={{
        backgroundImage: `url(${activeRegion.map})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/40" />

      {/* LEFT & RIGHT NAV BUTTONS */}
      <button
        onClick={prevRegion}
        className="absolute left-6 top-1/2 -translate-y-1/2 z-20
                   w-12 h-12 rounded-full border border-[#f4d58d]
                   text-[#f4d58d] hover:bg-[#f4d58d] hover:text-black
                   transition-all duration-300"
      >
        ❮
      </button>

      <button
        onClick={nextRegion}
        className="absolute right-6 top-1/2 -translate-y-1/2 z-20
                   w-12 h-12 rounded-full border border-[#f4d58d]
                   text-[#f4d58d] hover:bg-[#f4d58d] hover:text-black
                   transition-all duration-300"
      >
        ❯
      </button>

      {/* CONTENT */}
      <div className="relative z-10 flex min-h-screen px-20 items-center">
        {/* LEFT INFO */}
        <div className="max-w-lg text-white">
          <h1 className="text-6xl font-cinzel mb-6 region-3d">
            {activeRegion.name}
          </h1>

          <p className="text-gray-200 leading-relaxed font-poppins">
            {activeRegion.description}
          </p>
        </div>
      </div>
    </section>
  );
};

export default RegionsSection;
