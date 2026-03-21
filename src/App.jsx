import Navbar from "./components/Navbar.jsx";
import Hero from "./sections/Hero.jsx";
import About from "./sections/about.jsx";   // Capital A
import Skills from "./sections/skills.jsx"; // Capital S
import Projects from "./sections/Projects.jsx";
import Experience from "./sections/experience.jsx";
import Education from "./sections/education.jsx";
import Contact from "./sections/contacts.jsx";
function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <About />       {/* Capitalized */}
      <Skills />      {/* Capitalized */}
      <Projects />
      <Experience />
      <Education />
      <Contact />
    </>
  );
}

export default App;




