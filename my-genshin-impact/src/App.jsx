import Navbar from "./components/Navbar/Navbar.jsx";
import Hero from "./components/Hero/Hero.jsx";
import Characters from "./components/Character/Characters.jsx";
import Regions from "./components/Regions/Regions.jsx";
import Weapons from "./components/Weapons/Weapons.jsx"
import About from "./components/About/About.jsx";


function App() {
  return (
    <div className="App">
      <Navbar />
      <Hero />
      <Characters />
      <Regions />
      <Weapons />
      <About />
    </div>
  );
}

export default App;
