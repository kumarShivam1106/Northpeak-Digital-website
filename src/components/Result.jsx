import React from "react";
import { Star, TrendingUp } from "lucide-react";

const testimonials = [
    {
        name: "Sarah Johnson",
        role: "CEO, NovaTech",
        initials: "SJ",
        review:
            "NorthPeak transformed our online presence. Our website now converts significantly better and the user experience has never been stronger.",
    },
    {
        name: "Michael Carter",
        role: "Founder, Bright Labs",
        initials: "MC",
        review:
            "Working with NorthPeak was seamless. Their attention to detail and performance optimization exceeded every expectation.",
    },
];

const stats = [
    {
        number: "250+",
        title: "Projects Completed",
    },
    {
        number: "98%",
        title: "Client Satisfaction",
    },
    {
        number: "50+",
        title: "Brands Scaled",
    },
    {
        number: "12M+",
        title: "Monthly Impressions",
    },
];

const Results = () => {
    return (
        <section
            id="results"
            className="bg-gray-950 py-24 px-6"
        >
            <div className="max-w-7xl mx-auto">



                <div className="text-center">

                    <p className="uppercase tracking-[0.3em] text-cyan-400 text-sm font-semibold">
                        Client Success
                    </p>

                    <h2 className="mt-4 text-4xl md:text-5xl lg:text-6xl font-bold text-white">
                        Results That{" "}
                        <span className="bg-gradient-to-r from-cyan-400 via-sky-400 to-violet-500 bg-clip-text text-transparent">
                            Drive Growth
                        </span>
                    </h2>

                    <p className="mt-6 max-w-3xl mx-auto text-lg text-gray-400 leading-8">
                        We partner with ambitious businesses to build exceptional digital
                        experiences that create measurable growth and lasting impact.
                    </p>

                </div>


                <div className="mt-20 grid grid-cols-2 lg:grid-cols-4 gap-6">

                    {stats.map((item, index) => (
                        <div
                            key={index}
                            className="group rounded-3xl border border-gray-700 bg-gray-900/60 p-8 text-center transition-all duration-300 hover:-translate-y-2 hover:border-cyan-400 hover:shadow-xl hover:shadow-cyan-500/20"
                        >

                            <TrendingUp
                                size={30}
                                className="mx-auto text-cyan-400 mb-4"
                            />

                            <h3 className="text-4xl font-bold text-cyan-400">
                                {item.number}
                            </h3>

                            <p className="mt-3 text-gray-400">
                                {item.title}
                            </p>

                        </div>
                    ))}

                </div>

                {/* Trusted Companies */}

                <div className="mt-24">

                    <p className="text-center text-sm uppercase tracking-[0.35em] text-gray-500">
                        Trusted by innovative companies
                    </p>

                    <div className="mt-10 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">

                        {[
                            "NovaTech",
                            "BrightLabs",
                            "Vertex",
                            "PixelForge",
                            "Nexora",
                            "CloudNest",
                        ].map((company, index) => (
                            <div
                                key={index}
                                className="group flex items-center justify-center rounded-2xl border border-gray-700 bg-gray-900/50 py-5 transition-all duration-300 hover:-translate-y-1 hover:border-cyan-400 hover:bg-gray-900"
                            >
                                <span className="text-lg font-bold tracking-wide text-gray-500 transition-colors duration-300 group-hover:text-cyan-400">
                                    {company}
                                </span>
                            </div>
                        ))}

                    </div>

                </div>


                <div className="mt-24 grid lg:grid-cols-2 gap-8">

                    {testimonials.map((client, index) => (
                        <div
                            key={index}
                            className="group rounded-3xl border border-gray-700 bg-gray-900/60 p-8 transition-all duration-300 hover:-translate-y-2 hover:border-cyan-400 hover:shadow-xl hover:shadow-cyan-500/20"
                        >


                            <div className="flex gap-1 mb-6">

                                {[1, 2, 3, 4, 5].map((star) => (
                                    <Star
                                        key={star}
                                        size={18}
                                        fill="#22d3ee"
                                        className="text-cyan-400"
                                    />
                                ))}

                            </div>


                            <p className="text-gray-300 leading-8 text-lg italic">
                                "{client.review}"
                            </p>



                            <div className="mt-8 flex items-center gap-4">

                                <div className="w-14 h-14 rounded-full bg-gradient-to-r from-cyan-400 to-sky-500 flex items-center justify-center text-gray-950 font-bold text-lg transition-all duration-300 group-hover:scale-110">
                                    {client.initials}
                                </div>

                                <div>

                                    <h4 className="text-white font-semibold">
                                        {client.name}
                                    </h4>

                                    <p className="text-gray-400 text-sm">
                                        {client.role}
                                    </p>

                                </div>

                            </div>

                        </div>
                    ))}

                </div>

            </div>
        </section>
    );
};

export default Results;
