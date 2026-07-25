import React from "react";
import { CheckCircle } from "lucide-react";

const plans = [
    {
        name: "Starter",
        price: "$299",
        description: "Perfect for startups and small businesses.",
        popular: false,
        button: "Choose Starter",
        features: [
            "Responsive Website",
            "Up to 5 Pages",
            "SEO Setup",
            "Contact Form",
            "2 Revisions",
        ],
    },
    {
        name: "Professional",
        price: "$799",
        description: "Our most popular plan for growing businesses.",
        popular: true,
        button: "Get Started",
        features: [
            "Everything in Starter",
            "Custom UI / UX Design",
            "Performance Optimization",
            "CMS Integration",
            "Analytics Dashboard",
            "Priority Support",
        ],
    },
    {
        name: "Enterprise",
        price: "Custom",
        description: "Tailored solutions for large organizations.",
        popular: false,
        button: "Contact Sales",
        features: [
            "Unlimited Pages",
            "Dedicated Team",
            "Custom Integrations",
            "Security Audits",
            "Maintenance",
            "24/7 Support",
        ],
    },
];

const Pricing = () => {
    return (
        <section id="pricing" className="bg-gray-950 py-24 px-6">
            <div className="max-w-7xl mx-auto">



                <div className="text-center">

                    <p className="uppercase tracking-[0.35em] text-cyan-400 text-sm font-semibold">
                        Pricing
                    </p>

                    <h2 className="mt-4 text-4xl md:text-5xl lg:text-6xl font-bold text-white">
                        Simple Pricing For{" "}
                        <span className="bg-gradient-to-r from-cyan-400 via-sky-400 to-violet-500 bg-clip-text text-transparent">
                            Every Stage
                        </span>{" "}
                        Of Growth
                    </h2>

                    <p className="mt-6 max-w-3xl mx-auto text-lg text-gray-400 leading-8">
                        Choose the perfect plan for your business. Upgrade anytime as your
                        company grows.
                    </p>

                </div>


                <div className="mt-20 grid gap-8 lg:grid-cols-3">

                    {plans.map((plan, index) => (
                        <div
                            key={index}
                            className={`relative rounded-3xl border p-8 transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl
            ${plan.popular
                                    ? "border-cyan-400 bg-gray-900 shadow-xl shadow-cyan-500/20 lg:scale-105"
                                    : "border-gray-700 bg-gray-900/60 hover:border-cyan-400 hover:shadow-cyan-500/10"
                                }`}
                        >

                            

                            {plan.popular && (
                                <div className="absolute -top-4 left-1/2 -translate-x-1/2 rounded-full bg-gradient-to-r from-cyan-400 to-sky-500 px-5 py-2 text-sm font-bold text-gray-950 shadow-lg">
                                    MOST POPULAR
                                </div>
                            )}

                            

                            <h3 className="text-2xl font-bold text-white">
                                {plan.name}
                            </h3>

                            <p className="mt-3 text-gray-400">
                                {plan.description}
                            </p>

                            

                            <div className="mt-8">

                                <h2 className="text-5xl font-extrabold text-cyan-400">
                                    {plan.price}
                                </h2>

                                {plan.price !== "Custom" && (
                                    <p className="mt-2 text-gray-500">
                                        One-time project pricing
                                    </p>
                                )}

                            </div>

                            

                            <div className="mt-10 space-y-4">

                                {plan.features.map((feature, i) => (
                                    <div
                                        key={i}
                                        className="flex items-center gap-3"
                                    >
                                        <CheckCircle
                                            size={20}
                                            className="text-cyan-400 flex-shrink-0"
                                        />

                                        <span className="text-gray-300">
                                            {feature}
                                        </span>

                                    </div>
                                ))}

                            </div>

                            

                            <button
                                className={`mt-10 w-full rounded-full py-4 font-semibold transition-all duration-300
                ${plan.popular
                    ? "bg-gradient-to-r from-cyan-400 to-sky-500 text-gray-950 hover:shadow-xl hover:shadow-cyan-500/30 hover:scale-105"
                                        : "border border-gray-700 text-white hover:border-cyan-400 hover:bg-gray-800"
                                    }`}
                            >
                                {plan.button}
                            </button>

                        </div>
                    ))}

                </div>

            </div>
        </section>
    );
};

export default Pricing;