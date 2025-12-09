import gsap from "gsap"
import { ScrollTrigger, SplitText } from "gsap/all";
gsap.registerPlugin(ScrollTrigger, SplitText);

import Hero from "./sections/Hero.jsx"
import Navbar from "./components/Navbar.jsx";

const App = () => {
  return (
    <>
    <Navbar />
    <Hero />
    <div className="h-dvh bg-black" />
    </>
  )
}

export default App