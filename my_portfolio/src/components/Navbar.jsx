import React from "react";
import sign from "../assets/anisign.png";

 export default function Navbar(){
    return <nav className="bg-gradient-to-r from-red-400 to-purple-700 text-white px-8 md:px-16 lg:px-24 sticky top-0 z-10">
        <div className="container py-2 flex justify-center md:justify-between items-ceneter">
            <div className="text-2xl font-bold hidden md:inline">Anisha</div>
            <img src={sign} alt="" className="w-70 h-10 "/>
            <div className="space-x-6">
                <a href="#home" className="hover:text-gray-400">Home</a>
                <a href="#about" className="hover:text-gray-400">About Me</a>
                <a href="#services" className="hover:text-gray-400">Experties</a>
                <a href="#projects" className="hover:text-gray-400">Projects</a>
                
            </div>
<a href="#contact" className="bg-gradient-to-r from-slate-950 to-slate-950 text-white hidden md:inline transform transition transform duration-300 hover:scale-105 px-4 py-2 rounded-full">Contact Me</a>
        </div>
    </nav>
 }