import React from "react";
import {Slide,Fade} from "react-awesome-reveal";
import AboutImg from "../assets/Photo.jpg";

export default function About() {
    return (
        <div className="bg-gradient-to-r from-slate-950 to-slate-950 text-white text-center py-20 z-0 " id="about" data-aos= "zoom-in">
            <div className="container mx-auto px-8 md:px-16 lg:px-24">
             <h2 className="text-4xl font-bold text-center mb-12">Know Me More</h2>
                <div className="flex flex-col md:flex-row items-center md:space-x-12">
                
              <div className="flex-1">
              <Slide> <p className="text-lg mb-8 text-left ">Hey there! I'm a React developer with 2+ years of hands-on experience building responsive and user-friendly web apps. I enjoy turning ideas into interactive, well-structured code and love working with modern tools in the React ecosystem like hooks, context, and component libraries.
                    Over the past year, I’ve worked on real-world projects that helped me grow fast — from creating dynamic user interfaces to connecting APIs and making things smooth across devices. I’m always learning, whether it’s diving into new libraries or improving the way I write clean, maintainable code.
                    I’m passionate about building cool things, solving problems, and being part of a team that creates great user experiences.
                    </p></Slide> 
                    <div className="space-y-4">
                      
                        <div className="flex items-center">
                            <label htmlFor="htmlandcss" className="w-2/12">React.js</label>
                            <div className="grow bg-gray-800 rounded-full h-2.5">
                                <div className="bg-gradient-to-r from-red-400 to-purple-700 h-2.5 rounded-full transform transition-transform duration-300 hover:scale-105 w-11/12"></div>
                            </div>
                        </div>
                        <div className="flex items-center">
                            <label htmlFor="htmlandcss" className="w-2/12">Javascript</label>
                            <div className="grow bg-gray-800 rounded-full h-2.5">
                                <div className="bg-gradient-to-r from-red-400 to-purple-700 h-2.5 rounded-full transform transition-transform duration-300 hover:scale-105 w-9/12"></div>
                            </div>
                        </div>
                        <div className="flex items-center">
                            <label htmlFor="htmlandcss" className="w-2/12">HTML,CSS & Bootstrap</label>
                            <div className="grow bg-gray-800 rounded-full h-2.5">
                                <div className="bg-gradient-to-r from-red-400 to-purple-700 h-2.5 rounded-full transform transition-transform duration-300 hover:scale-105 w-9/12"></div>
                            </div>
                        </div>
                        <div className="flex items-center">
                            <label htmlFor="htmlandcss" className="w-2/12">Git/Github</label>
                            <div className="grow bg-gray-800 rounded-full h-2.5">
                                <div className="bg-gradient-to-r from-red-400 to-purple-700 h-2.5 rounded-full transform transition-transform duration-300 hover:scale-105 w-10/12"></div>
                            </div>
                        </div>
                    </div>

                    <div className="mt-12 flex justify-between text-center">
                        <div>
                            <h3 className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-red-400 to-purple-700">2+</h3>
                            <p>Years Experience</p>
                        </div>
                        <div>
                            <h3 className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-red-400 to-purple-700">10+</h3>
                            <p>Projects Completed</p>
                        </div>
                       
                    </div>
                    </div>  
                    <img src={AboutImg} alt="" className="w-72 h-80 rounded object-cover mb-8 md:mb-0 transform transition-transform duration-300 hover:scale-105 opacity-50"/>
            </div>
            </div>
        </div>
    )
}