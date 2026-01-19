import React from "react";
import Logo from "../../assets/NavbarImages/logo.png"; // Your logo image

const Navbar = () => {

  const scrollToSection = (id) => {
  const section = document.getElementById(id);
  if (section) {
    section.scrollIntoView({ behavior: "smooth" });
  }
};


  return (
    <nav className="bg-[#0B1E4A] w-full fixed top-0 z-50 shadow-md ">
      <div className="max-w-7xl mx-auto px-6 py-2 flex items-center justify-between">
        {/* Logo */}
        <div>
          <img src={Logo} alt="Genshin Impact Logo" className="w-32 object-contain" />
        </div>

        {/* Menu Items - Desktop */}
       {/* Menu Items - Desktop */}
<ul className="hidden md:flex space-x-8 text-white font-cinzel font-medium text-3d">
  <li className="cursor-pointer transition-all duration-300
                 hover:text-[#7AA2FF]
                 hover:drop-shadow-[0_0_12px_rgba(122,162,255,0.9)]" onClick={() => scrollToSection("home")}>
    Home
  </li>

  <li className="cursor-pointer transition-all duration-300
                 hover:text-[#7AA2FF]
                 hover:drop-shadow-[0_0_12px_rgba(122,162,255,0.9)]"  onClick={() => scrollToSection("characters")}> 
    Characters
  </li>

  <li className="cursor-pointer transition-all duration-300
                 hover:text-[#7AA2FF]
                 hover:drop-shadow-[0_0_12px_rgba(122,162,255,0.9)]" onClick={() => scrollToSection("regions")}>
    Regions
  </li>

  <li className="cursor-pointer transition-all duration-300
                 hover:text-[#7AA2FF]
                 hover:drop-shadow-[0_0_12px_rgba(122,162,255,0.9)]" onClick={() => scrollToSection("weapons")}>
    Weapons
  </li>

  <li className="cursor-pointer transition-all duration-300
                 hover:text-[#7AA2FF]
                 hover:drop-shadow-[0_0_12px_rgba(122,162,255,0.9)]" onClick={() => scrollToSection("about")}>
    About
  </li>
</ul>


      </div>
    </nav>
  );
};

export default Navbar;
