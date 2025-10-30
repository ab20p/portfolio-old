import React from "react";
import projectImg from "../assets/project.jpg";
import pickupninja from "../assets/pickupninja.png";
import nextyn from "../assets/nextyn.png";
import endura from "../assets/jbgendura.jpg";
import fooddelivery from "../assets/fooddelivery.png";

const projects = [
    {
        id: 1,
        title: "Online food ordering App",
        image:fooddelivery,
        techstack:"React.JS + Vite",
        description: "Done the functionalities of various Single Page Applications using React.",
        url:`https://tastytreatsfood.netlify.app/`
    },
    {
        id: 2,
        title: "My Portfolio Website",
        image:projectImg,
        techstack:"React.JS + Vite",
        description: "Done the functionalities of various Single Page Applications using React.",
        url : `https://myportfolioreact-tailwind.netlify.app/`
    },
    {
        id: 3,
        title: "Pickup Ninja",
        image:pickupninja,
        techstack:"MERN Stack",
        description: "Done the functionalities of various Single Page Applications using React.",
        url: `https://pickup.ninja/`,
    },
    {
        id: 4,
        title: "Nextyn's Website and Nextyn's Expert cloud",
        image:nextyn,
        techstack:"MERN Stack",
        description: "Done the functionalities of various Single Page Applications using React.",
        url:`https://www.nextyn.com/`,
    },
    {
        id: 5,
        title: "JBG Endura",
        image:endura,
        techstack:"React Ionic",
        description: "Done the functionalities of various Single Page Applications using React.",
        url:`https://jbgendura101.com/`,
    },
    {
        id: 6,
        title: "Task Management System",
        image:projectImg,
        techstack:"MERN Stack",
        description: "Done the functionalities of various Single Page Applications using React."
    }
]


export default function Projects() {
    return (
        <div className="bg-gradient-to-r from-slate-950 to-slate-950 text-white text-center py-20 z-0 " id="projects" data-aos= "zoom-in">
            <div className="container mx-auto px-8 md:px-16 lg:px-24">
                <h2 className="text-4xl font-bold text-center mb-12">My Projects</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                   {projects.map(project =>(
                    <div key={project.id} className="bg-gray-800 p-6 rounded-lg hover:shadow-lg transform transition-transform duration-300 hover:scale-105">
                        <img src={project.image} alt={project.title} className="rounded-lg mb-4 w-full h-48 object-cover"/>
                        <h3 className="text-2xl font-bold mb-2">{project.title}</h3>
                        <p className="text-gray-400 mb-4">{project.techstack}</p>
                        <p className="text-gray-400 mb-4">{project.description}</p>
                        <a href={project.url} className="inline-block bg-gradient-to-r from-red-400 to-purple-700 text-white px-4 py-2 rounded-full" target="blank" rel="noopener noreferrer">Check It</a>
                    </div>
                   ))}
                    </div>
                    </div>
                </div>
    )
}