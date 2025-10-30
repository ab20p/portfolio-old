import React from "react";
import AboutImg from "../assets/Photo.jpg";

const services = [
    {
        id: 1,
        title: "React.js Development",
        description: "Done the functionalities of various Single Page Applications using React."
    },
    {
        id: 2,
        title: "Frontend Development",
        description: "Built responsive,simple and clean user interface and integrated all server side code in frontend."
    },
    {
        id: 3,
        title: "Web Development",
        description: "Created user-friendly and visually appealing fully functional websites."
    },
    {
        id: 4,
        title: "Backend Development",
        description: "Learning and Developing Server side APIs."
    },
    {
        id: 5,
        title: "Version Control",
        description: "Gained real world experience in working with Git/Github."
    },
    {
        id: 6,
        title: "Web Design",
        description: "Designed Simple and clean UIs."
    }
]

export default function Service() {
    return (
        <div className="bg-gradient-to-r from-slate-950 to-slate-950 text-white text-center py-20 z-0 " id="services" data-aos= "zoom-in">
            <div className="container mx-auto px-8 md:px-16 lg:px-24">
                <h2 className="text-4xl font-bold text-center mb-12">My Areas of Experties</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {services.map(service => (
                        <div key={service.id} className="bg-gray-800 px-6 pb-6 rounded-lg hover:shadow-lg transform transition-transform duration-300 hover:scale-105">
                       <div className="text-center text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-red-400 to-purple-700">
                        {service.id}
                       </div>
                       <h3 className="mt-2 text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-red-400 to-purple-700">{service.title}</h3>
                       <p className="mt-2 text-gray-300">{service.description}</p>
                       {/* <a href="#" className="mt-4 inline-block text-purple-500 hover:text-purple-800">Read More</a> */}
                        </div>
                    ))}
                </div>
            </div>
        </div>
    )

}