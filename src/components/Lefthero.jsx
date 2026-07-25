import React from "react";
import { Rocket, ArrowRight } from "lucide-react";

const LeftHero = () => {
    return (
        <div className="w-full lg:w-1/2 flex flex-col justify-center py-16 lg:py-24 space-y-8 p-8">

            <div className="flex items-center gap-2 w-fit rounded-full border border-cyan-400/20 bg-cyan-400/10 px-4 py-2 backdrop-blur-sm">
                <Rocket
                    size={18}
                    className="text-cyan-400"
                    strokeWidth={2}
                />
                <span className="text-sm font-medium text-cyan-300">
                    Trusted by 250+ Growing Businesses
                </span>
            </div>


            <h1 className="max-w-2xl text-5xl md:text-6xl lg:text-7xl font-extrabold leading-tight tracking-tight text-gray-400">
                Helping Businesses <br />
                Reach Their{" "}
                <span className="bg-gradient-to-r from-cyan-400 via-sky-400 to-violet-500 bg-clip-text text-transparent">
                    Peak
                </span>{" "}
                Potential
            </h1>

            <p className="max-w-xl text-lg leading-8 text-gray-600">
                We design high-performance websites, build scalable digital products,
                and craft growth-focused marketing strategies that help ambitious
                brands stand out, attract customers, and scale with confidence.
            </p>


            <div className="flex flex-col sm:flex-row gap-4">

                <button className="group flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-cyan-400 to-sky-500 px-8 py-4 font-semibold text-gray-950 transition-all duration-300 hover:scale-105 hover:shadow-xl hover:shadow-cyan-500/30">
                    Start Your Project
                    <ArrowRight
                        size={20}
                        className="transition-transform duration-300 group-hover:translate-x-1"
                    />
                </button>

                <button className="rounded-full border border-gray-700 bg-gray-900/40 px-8 py-4 font-semibold text-gray-200 transition-all duration-300 hover:border-cyan-400 hover:bg-gray-800 hover:text-cyan-300">
                    Explore Services
                </button>

            </div>

            <div className="grid grid-cols-3 gap-8 pt-6 max-w-lg">

                <div>
                    <h2 className="text-3xl font-bold text-cyan-400">
                        250+
                    </h2>
                    <p className="mt-2 text-sm text-gray-400">
                        Projects Delivered
                    </p>
                </div>

                <div>
                    <h2 className="text-3xl font-bold text-cyan-400">
                        98%
                    </h2>
                    <p className="mt-2 text-sm text-gray-400">
                        Client Satisfaction
                    </p>
                </div>

                <div>
                    <h2 className="text-3xl font-bold text-cyan-400">
                        50+
                    </h2>
                    <p className="mt-2 text-sm text-gray-400">
                        Brands Scaled
                    </p>
                </div>

            </div>

        </div>
    );
};

export default LeftHero;