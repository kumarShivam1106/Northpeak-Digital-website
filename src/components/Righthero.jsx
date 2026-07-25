import React from "react";
import {
    LayoutDashboard,
    TrendingUp,
    BarChart3,
    Globe,
    Users,
} from "lucide-react";

const RightHero = () => {
    return (
        <div className="relative hidden lg:flex w-1/2 items-center justify-center p-4">


            <div className="absolute top-20 right-20 h-72 w-72 rounded-full bg-cyan-500/20 blur-3xl"></div>

            <div className="absolute bottom-10 left-10 h-60 w-60 rounded-full bg-violet-500/10 blur-3xl"></div>


            <div className="relative w-[520px] rounded-3xl border border-gray-700 bg-gray-900/70 backdrop-blur-xl shadow-2xl shadow-cyan-500/10 p-8">


                <div className="flex items-center justify-between mb-8">

                    <div className="flex items-center gap-3">
                        <LayoutDashboard className="text-cyan-400" size={24} />
                        <h2 className="text-xl font-bold text-gray-50">
                            Analytics Dashboard
                        </h2>
                    </div>

                    <span className="rounded-full bg-cyan-400/10 border border-cyan-400/20 px-3 py-1 text-xs text-cyan-300">
                        Live
                    </span>

                </div>


                <div className="mb-8">

                    <div className="flex items-center justify-between">

                        <div>
                            <p className="text-gray-400 text-sm">
                                Revenue
                            </p>

                            <h3 className="text-3xl font-bold text-gray-50 mt-1">
                                $48.2K
                            </h3>
                        </div>

                        <div className="flex items-center gap-2 rounded-full bg-green-500/10 px-3 py-1 text-green-400 text-sm">

                            <TrendingUp size={16} />

                            +24%

                        </div>

                    </div>


                    <div className="flex items-end gap-3 h-40 mt-8">

                        {[45, 80, 60, 110, 75, 130, 95].map((height, index) => (
                            <div
                                key={index}
                                className="flex-1 rounded-t-xl bg-gradient-to-t from-cyan-500 to-sky-700 transition-all duration-300 hover:scale-105"
                                style={{ height }}
                            ></div>
                        ))}

                    </div>

                </div>

   

                <div className="grid grid-cols-2 gap-4">

                    <div className="rounded-2xl border border-gray-700 bg-gray-800/60 p-4">

                        <div className="flex items-center gap-2">

                            <BarChart3 size={18} className="text-cyan-400" />

                            <span className="text-gray-300 text-sm">
                                Conversion
                            </span>

                        </div>

                        <h3 className="mt-4 text-2xl font-bold text-gray-50">
                            8.4%
                        </h3>

                        <div className="mt-4 h-2 rounded-full bg-gray-700">

                            <div className="h-full w-4/5 rounded-full bg-gradient-to-r from-cyan-400 to-sky-500"></div>

                        </div>

                    </div>

                    <div className="rounded-2xl border border-gray-700 bg-gray-800/60 p-4">

                        <div className="flex items-center gap-2">

                            <Globe size={18} className="text-cyan-400" />

                            <span className="text-gray-300 text-sm">
                                Visitors
                            </span>

                        </div>

                        <h3 className="mt-4 text-2xl font-bold text-gray-50">
                            124K
                        </h3>

                        <p className="text-sm text-green-400 mt-2">
                            +18% this month
                        </p>

                    </div>

                </div>

            </div>



            <div className="absolute top-20 left-5 rounded-2xl border border-gray-700 bg-gray-900/80 backdrop-blur-xl p-4 shadow-xl">

                <div className="flex items-center gap-2">

                    <TrendingUp className="text-green-400" size={18} />

                    <span className="text-gray-300 text-sm">
                        SEO Growth
                    </span>

                </div>

                <h3 className="mt-2 text-2xl font-bold text-green-400">
                    +34%
                </h3>

            </div>



            <div className="absolute bottom-16 right-0 rounded-2xl border border-gray-700 bg-gray-900/80 backdrop-blur-xl p-4 shadow-xl">

                <div className="flex items-center gap-2">

                    <Users className="text-cyan-400" size={18} />

                    <span className="text-gray-300 text-sm">
                        Active Users
                    </span>

                </div>

                <h3 className="mt-2 text-2xl font-bold text-cyan-400">
                    10.2K
                </h3>

            </div>

        </div>
    );
};

export default RightHero;