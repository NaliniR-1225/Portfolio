import React, { useEffect } from "react";
import AOS from 'aos';
import 'aos/dist/aos.css';
import Hero from "./Components/Hero/Hero";
import Aos from "aos";
import Skills from "./Components/Skills";
import Experience from "./Components/Experience";
import Language from "./Components/Language";
import Projects from "./Components/Projects";
import Contact from "./Components/Contact";
import Footer from "./Components/Footer";

export default function App(){
  useEffect(()=>{
    AOS.init({
      duration:1000,
    });
  },[]);
  return(
    <main className="bg-[#061636]">
      <Hero/>
      <Skills/>
      <Experience/>
      <Language/>
      <Projects/>
      <Contact/>
      <Footer/>
    </main>
  )
}