import { useState } from "react";
import Navbar from "./components/Navbar.jsx";
import Hero from "./components/Hero.jsx";
import SkillsAndHobbies from "./components/SkillsAndHobbies.jsx";
import Projects from "./components/Projects.jsx";
import Socials from "./components/Socials.jsx";
import Footer from "./components/Footer.jsx";
import "./App.css";

export default function App() {
  const [lightMode, setLightMode] = useState(false);

  return (
    <div className={lightMode ? "app light-mode" : "app"}>
      <Navbar
        onToggleTheme={() => setLightMode((v) => !v)}
        lightMode={lightMode}
      />
      <Hero />
      <hr />
      <SkillsAndHobbies />
      <hr />
      <Projects />
      <hr />
      <Socials />
      <Footer />
    </div>
  );
}
