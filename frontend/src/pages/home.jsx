import { Link, NavLink } from "react-router-dom";
import logo from "../assets/favicon.png";

const services = [
    {
        title: "Technology Solutions",
        description:
            "Modern and scalable solutions designed around your business needs.",
        icon: (
            <svg
                className="w-7 h-7"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
            >
                <rect
                    x="3"
                    y="4"
                    width="18"
                    height="13"
                    rx="2"
                    strokeWidth="1.8"
                />
                <path
                    d="M8 21h8M12 17v4"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                />
            </svg>
        ),
    },
    {
        title: "System Integration",
        description:
            "Connect your systems and workflows for better performance and efficiency.",
        icon: (
            <svg
                className="w-7 h-7"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
            >
                <path
                    d="M10 13a5 5 0 0 0 7.07.07l2-2a5 5 0 0 0-7.07-7.07l-1.15 1.15"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                />

                <path
                    d="M14 11a5 5 0 0 0-7.07-.07l-2 2A5 5 0 0 0 7 20l1.15-1.15"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                />
            </svg>
        ),
    },
    {
        title: "Business Solutions",
        description:
            "Practical solutions that simplify operations and drive business growth.",
        icon: (
            <svg
                className="w-7 h-7"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
            >
                <path
                    d="M4 19V9M10 19V5M16 19v-7M22 19V3"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                />
            </svg>
        ),
    },
];

function Home() {
    return (
        <div className="bg-white">

            {/* ================= HERO ================= */}
            <section className="relative overflow-hidden bg-[#FCFCFA]">

                {/* subtle decorative lines */}
                <div className="absolute right-0 top-0 opacity-30 pointer-events-none">
                    <div className="w-[500px] h-[500px] border border-[#C8102E]/10 rounded-full translate-x-1/2 -translate-y-1/3" />
                    <div className="absolute inset-10 border border-[#C8102E]/10 rounded-full" />
                    <div className="absolute inset-20 border border-[#C8102E]/10 rounded-full" />
                </div>

                <div className="relative max-w-7xl mx-auto px-6 lg:px-8">

                    <div className="min-h-[650px] grid lg:grid-cols-2 items-center gap-12 py-20">

                        {/* Left */}
                        <div className="max-w-2xl">

                            <p className="text-[#C8102E] text-sm font-semibold tracking-[0.2em] uppercase mb-6">
                                Looop Prime System
                            </p>

                            <h1 className="text-5xl md:text-6xl lg:text-[68px] leading-[1.05] font-bold tracking-tight text-[#151922]">

                                Smart Solutions.

                                <span className="block text-[#C8102E] mt-2">
                                    Seamless Systems.
                                </span>

                                <span className="block mt-2">
                                    Stronger Future.
                                </span>

                            </h1>

                            <p className="mt-7 text-lg md:text-xl text-gray-500 leading-8 max-w-xl">
                                Looop Prime System delivers innovative and reliable
                                solutions to help your business grow and perform better.
                            </p>

                            <div className="mt-9 flex flex-wrap gap-4">

                                <Link
                                    to="/services"
                                    className="bg-[#C8102E] text-white px-7 py-3.5 rounded-md font-semibold hover:bg-[#A80D26] transition"
                                >
                                    Explore Services
                                </Link>

                                <Link
                                    to="/about"
                                    className="border border-[#C8102E] text-[#C8102E] px-7 py-3.5 rounded-md font-semibold hover:bg-[#C8102E] hover:text-white transition"
                                >
                                    Learn More
                                </Link>

                            </div>

                        </div>

                        {/* Right Logo Visual */}
                        <div className="relative flex justify-center items-center">

                            <div className="absolute w-[400px] h-[400px] bg-[#C8102E]/[0.035] rounded-full" />

                            <div className="absolute w-[310px] h-[310px] bg-[#F5B51B]/[0.06] rounded-full" />

                            {/* Watermark Logo */}
                            <img
                                src={logo}
                                alt=""
                                className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2
                                           w-[320px] h-[320px]
                                           opacity-50
                                           object-contain
                                           pointer-events-none
                                           select-none
                                           "
                            />


                            {/* yellow dot */}
                            <div className="absolute top-20 right-16 w-5 h-5 rounded-full bg-[#F5B51B]" />

                            {/* red dot */}
                            <div className="absolute bottom-20 left-20 w-2.5 h-2.5 rounded-full bg-[#C8102E]" />

                        </div>

                    </div>

                </div>
            </section>


            {/* ================= SERVICES ================= */}
            <section className="py-24 bg-white">

                <div className="max-w-7xl mx-auto px-6 lg:px-8">

                    {/* Heading */}
                    <div className="text-center">

                        <p className="text-[#C8102E] text-sm font-semibold tracking-[0.2em] uppercase">
                            Our Services
                        </p>

                        <h2 className="mt-3 text-4xl md:text-5xl font-bold text-[#151922]">
                            What We Offer
                        </h2>

                        <div className="mx-auto mt-5 w-10 h-[3px] bg-[#C8102E]" />

                    </div>


                    {/* Cards */}
                    <div className="grid md:grid-cols-3 gap-6 mt-14">

                        {services.map((service) => (
                            <div
                                key={service.title}
                                className="group border border-gray-200 rounded-xl p-8 bg-white hover:border-[#C8102E]/30 hover:shadow-[0_15px_45px_rgba(0,0,0,0.06)] transition duration-300"
                            >

                                <div className="w-14 h-14 rounded-full bg-[#C8102E]/[0.06] text-[#C8102E] flex items-center justify-center">
                                    {service.icon}
                                </div>

                                <h3 className="mt-7 text-xl font-bold text-[#151922]">
                                    {service.title}
                                </h3>

                                <p className="mt-4 text-gray-500 leading-7">
                                    {service.description}
                                </p>

                                <Link
                                    to="/services"
                                    className="inline-flex items-center gap-2 mt-7 text-[#C8102E] font-semibold group-hover:gap-3 transition-all"
                                >
                                    Learn More
                                    <span>→</span>
                                </Link>

                            </div>
                        ))}

                    </div>

                </div>

            </section>


            {/* ================= WHY US ================= */}
            <section className="py-24 bg-[#FAFAF8]">

                <div className="max-w-7xl mx-auto px-6 lg:px-8">

                    <div className="grid lg:grid-cols-2 gap-16 items-center">

                        <div>

                            <p className="text-[#C8102E] text-sm font-semibold tracking-[0.2em] uppercase">
                                Why Looop Prime
                            </p>

                            <h2 className="mt-4 text-4xl md:text-5xl font-bold text-[#151922] leading-tight">
                                Technology that works
                                <span className="text-[#C8102E]"> for you.</span>
                            </h2>

                            <p className="mt-6 text-gray-500 text-lg leading-8">
                                We focus on understanding the real problem before choosing
                                the technology. The result is simple, reliable and useful
                                solutions built around your business.
                            </p>

                        </div>


                        <div className="grid grid-cols-2 gap-4">

                            <div className="bg-white p-7 rounded-xl border border-gray-100">
                                <p className="text-4xl font-bold text-[#C8102E]">
                                    01
                                </p>
                                <h3 className="mt-5 font-bold text-lg">
                                    Understand
                                </h3>
                                <p className="mt-2 text-sm text-gray-500 leading-6">
                                    Understand your business and its challenges.
                                </p>
                            </div>

                            <div className="bg-white p-7 rounded-xl border border-gray-100">
                                <p className="text-4xl font-bold text-[#F5B51B]">
                                    02
                                </p>
                                <h3 className="mt-5 font-bold text-lg">
                                    Strategize
                                </h3>
                                <p className="mt-2 text-sm text-gray-500 leading-6">
                                    Find the right approach and technology.
                                </p>
                            </div>

                            <div className="bg-[#C8102E] text-white p-7 rounded-xl">
                                <p className="text-4xl font-bold text-[#F5B51B]">
                                    03
                                </p>
                                <h3 className="mt-5 font-bold text-lg">
                                    Build
                                </h3>
                                <p className="mt-2 text-sm text-white/70 leading-6">
                                    Build reliable solutions that deliver value.
                                </p>
                            </div>

                            <div className="bg-white p-7 rounded-xl border border-gray-100">
                                <p className="text-4xl font-bold text-[#C8102E]">
                                    04
                                </p>
                                <h3 className="mt-5 font-bold text-lg">
                                    Grow
                                </h3>
                                <p className="mt-2 text-sm text-gray-500 leading-6">
                                    Improve, scale and grow with confidence.
                                </p>
                            </div>

                        </div>

                    </div>

                </div>

            </section>


            {/* ================= CTA ================= */}
            <section className="py-20 bg-[#C8102E]">

                <div className="max-w-5xl mx-auto px-6 text-center">

                    <h2 className="text-4xl md:text-5xl font-bold text-white">
                        Ready to build something better?
                    </h2>

                    <p className="mt-5 text-white/75 text-lg">
                        Let's turn your ideas and challenges into practical solutions.
                    </p>

                    <Link
                        to="/about"
                        className="inline-block mt-8 bg-white text-[#C8102E] px-8 py-3.5 rounded-md font-semibold hover:bg-[#FFF8E6] transition"
                    >
                        Let's Connect
                    </Link>

                </div>

            </section>

        </div>
    );
}

export default Home;