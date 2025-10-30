import React from "react";
import Heroimage from "../assets/Photo.jpg";

 export default function Hero(){
    return (
        <div className="bg-gradient-to-r from-slate-950 to-slate-950 text-white text-center py-16 z-0" data-aos= "zoom-in" id="home">
            <img src={Heroimage} alt="Hero Image" className="mx-auto mb-8 w-48 h-48 rounded-full object-cover transform transition-transform duration-300 hover:scale-105 opacity-50" />
            <h1 className="text-4xl font-bold">
                I'm {" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-400 to-purple-700 relative w-[max-content] font-bold before:absolute before:inset-0 before:bg-slate-950 before:animate-typewriter">Anisha Prusty ..</span>
                , React Developer
            </h1>
            <p className="mt-4 text-lg text-gray-300">I am an innovative and passionate React developer with specialize in respponsive web applications.</p>
            <div className="mt-8 space-x-4">

            </div>
        </div>
    )
 }