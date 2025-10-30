import { useState,useEffect } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Service from './components/Service'
import Projects from './components/Projects'
import Contact from './components/Contact'
import Footer from './components/Footer';
import "./assets/Photo.jpg";
import AOS from 'aos';
import "aos/dist/aos.css";

function App() {
  const [count, setCount] = useState(0)

  useEffect(()=>{
    AOS.init({duration:1200})
  })

  return (
    <div className='w-[100%] min-h-screen bg-gradient-to-r from-slate-950 to-slate-950'>
     <Navbar  />
     <Hero/>
     <About/>
     <Service/>
     <Projects />
     <Contact />
     {/* <Footer/> */}
    </div>
  )
}

export default App
