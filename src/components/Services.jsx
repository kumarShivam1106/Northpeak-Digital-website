import React from 'react'
import {
    Code2,
    Palette,
    TrendingUp,
    Gauge,
    Smartphone,
    ShieldCheck,
} from "lucide-react";

import ServiceCard from "./ServiceCard";

const Services = () => {
    const services = [
        {
            icon: <Code2 size={32} />,
            title: "Web Development",
            description:
                "Fast, responsive, and scalable websites built using modern technologies.",
        },
        {
            icon: <Palette size={32} />,
            title: "UI / UX Design",
            description:
                "Beautiful user interfaces designed to improve engagement and usability.",
        },
        {
            icon: <TrendingUp size={32} />,
            title: "Digital Marketing",
            description:
                "Growth-focused marketing strategies that increase visibility and conversions.",
        },
        {
            icon: <Gauge size={32} />,
            title: "Performance",
            description:
                "Optimize speed, SEO, and Core Web Vitals for maximum performance.",
        },
        {
            icon: <Smartphone size={32} />,
            title: "Responsive Design",
            description:
                "Pixel-perfect experiences across desktops, tablets, and smartphones.",
        },
        {
            icon: <ShieldCheck size={32} />,
            title: "Maintenance",
            description:
                "Reliable updates, security monitoring, and continuous technical support.",
        },
    ];
    return (
        <div className='w-full bg-gray-950 py-24 px-6'>
            <h1 className='bg-gradient-to-r from from-cyan-400 via-sky-400 to-violet-500 bg-clip-text text-transparent flex justify-center font-semibold text-lg'>OUR SERVICES</h1>
            <h2 className=' text-gray-400 text-4xl md:text-5xl lg:text-6xl m-4 pt-5'>Solutions Built for Modern Businesses</h2>
            <p className=' mt-5 text-lg text-gray-600 leading-10 m-4 max-w-3xl'>We combine strategy, design, and technology <br></br>to create digital experiences that drive growth.</p>

            <div className="mt-20 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
                {services.map((service, index) => (
                    <ServiceCard
                        key={index}
                        icon={service.icon}
                        title={service.title}
                        description={service.description}
                    />
                ))}
            </div>

        </div>
    )
}

export default Services
