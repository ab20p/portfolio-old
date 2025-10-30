import React from "react";
import AboutImg from "../assets/Photo.jpg";
import {FaEnvelope,  FaGithub,  FaLinkedin,  FaMapMarkedAlt, FaPhone } from "react-icons/fa"

export default function Contact() {

    return (
        <div className="bg-gradient-to-r from-slate-950 to-slate-950 text-white text-center py-20 " id="contact" data-aos= "zoom-in">
            <div className="container mx-auto px-8 md:px-16 lg:px-24">
                <h2 className="text-4xl font-bold text-center mb-12">Get In Touch with Me</h2>
                <div className="flex flex-col md:flex-row items-center md:space-x-12">
                
                    <div className="flex-1 ml-8 ">
                       <h3 className="text-3xl font-bold text-transparent text-center bg-clip-text bg-gradient-to-r  relative from-red-400 to-purple-700 before:absolute before:inset-0 before:bg-slate-950
before:animate-typewriter mb-8">Let's Connect</h3>
                       <p className="text-xl text-center font-bold mb-4">I am open to discuss any projects and work opportunities.</p>
                       <div className="mb-2 ">
                        <FaEnvelope className="inline-block text-purple-700 mr-2"></FaEnvelope>
                        <a href="mailto:youremail@exampple.com" className="hover:underline">
                            ab2024p@gmail.com
                        </a>
                       </div>
                       <div className="mb-2 ">
                        <FaLinkedin className="inline-block text-purple-700 mr-2"></FaLinkedin>
                        <span>https://www.linkedin.com/in/anisha-prusty-557822360/</span>
                       </div>
                       <div className="mb-2 ">
                        <FaGithub className="inline-block text-purple-700 mr-2"></FaGithub>
                        <span>https://github.com/ab20p/</span>
                       </div>
                       <div className="mb-2 ">
                        <FaMapMarkedAlt className="inline-block text-purple-700 mr-2"></FaMapMarkedAlt>
                        <span>Bhubaneswar,India</span>
                       </div>
                    </div>
                   
                </div>
            </div>
        </div>
    )
}