import React from "react";
import { ArrowRight } from "lucide-react";

const ServiceCard = ({ icon, title, description }) => {
    return (
        <div className="group rounded-3xl border border-gray-700 bg-gray-900/60 p-8 transition-all duration-300 hover:-translate-y-2 hover:border-cyan-400 hover:shadow-2xl hover:shadow-cyan-500/10">


            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-cyan-400/10 text-cyan-400 transition-all duration-300 group-hover:scale-110 group-hover:bg-cyan-400/20">
                {icon}
            </div>


            <h3 className="mt-6 text-2xl font-bold text-gray-50">
                {title}
            </h3>

            
            <p className="mt-4 leading-7 text-gray-400">
                {description}
            </p>

            
            <button className="group/btn mt-8 flex items-center gap-2 font-semibold text-cyan-400 transition-all duration-300 hover:text-cyan-300">
                Learn More
                <ArrowRight
                    size={18}
                    className="transition-transform duration-300 group-hover/btn:translate-x-2"
                />
            </button>

        </div>
    );
};

export default ServiceCard;

