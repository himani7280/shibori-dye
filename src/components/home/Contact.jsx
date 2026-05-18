import React from "react";
import {
    FaPhoneAlt,
    FaEnvelope,
    FaMapMarkerAlt,
} from "react-icons/fa";

const Contact = () => {
    return (
        <section id="contact" className="bg-[#fafaef] py-12 md:py-16 lg:py-20 px-4 sm:px-6 lg:px-8 overflow-hidden relative">

            <div className="max-w-7xl mx-auto relative z-10">

                <div className="text-center mb-12 md:mb-16">
                    <div className="inline-flex items-center gap-2 px-4 py-2 bg-[#14264c]/10 backdrop-blur-sm rounded-full border border-[#a9804f]/30">
                        <span className="relative flex h-2 w-2">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#14264c] opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-2 w-2 bg-[#14264c]"></span>
                        </span>
                        <span className="text-sm font-semibold text-[#14264c] tracking-wide uppercase">contact us</span>
                    </div>

                    <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black text-[#a9804f] mt-6 leading-tight">
                        Let's Create Something <br />
                        <span className="text-[#14264c]">Beautiful Together</span>
                    </h1>

                    <p className="text-gray-700 mt-6 max-w-2xl mx-auto leading-relaxed px-4">
                        Connect with our premium Bakhiya shibori for custom designs,
                        creative patterns, and luxury textile solutions.
                    </p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-10 lg:gap-12 items-stretch">

                    {/* Contact Info Card */}
                    <div className="bg-[#fafaef] p-6 sm:p-8 md:p-10 rounded-[35px] shadow-xl border border-[#14264c] flex flex-col h-full">

                        <h2 className="text-2xl sm:text-3xl font-bold text-[#14264c] mb-6 md:mb-8">
                            Get In Touch
                        </h2>

                        <div className="space-y-6 flex-grow">
                            {/* Phone */}
                            <div className="flex items-start gap-4 sm:gap-5 group">
                                <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-[#a9804f] text-[#14264c] flex items-center justify-center text-lg sm:text-xl shadow-lg group-hover:scale-110 transition duration-300 flex-shrink-0">
                                    <FaPhoneAlt />
                                </div>
                                <div>
                                    <h3 className="font-semibold text-base sm:text-lg text-[#14264c]">
                                        Phone Number
                                    </h3>
                                    <p className="text-gray-700 mt-1 text-sm sm:text-base break-all">
                                        +91 97173 37683
                                    </p>
                                </div>
                            </div>

                            {/* Email */}
                            <div className="flex items-start gap-4 sm:gap-5 group">
                                <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-[#a9804f] text-[#14264c] flex items-center justify-center text-lg sm:text-xl shadow-lg group-hover:scale-110 transition duration-300 flex-shrink-0">
                                    <FaEnvelope />
                                </div>
                                <div>
                                    <h3 className="font-semibold text-base sm:text-lg text-[#14264c]">
                                        Email Address
                                    </h3>
                                    <p className="text-gray-700 mt-1 text-sm sm:text-base break-all">
                                        info@dyecraft.com
                                    </p>
                                </div>
                            </div>

                            {/* Address */}
                            <div className="flex items-start gap-4 sm:gap-5 group">
                                <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-[#a9804f] text-[#14264c] flex items-center justify-center text-lg sm:text-xl shadow-lg group-hover:scale-110 transition duration-300 flex-shrink-0">
                                    <FaMapMarkerAlt />
                                </div>
                                <div>
                                    <h3 className="font-semibold text-base sm:text-lg text-[#14264c]">
                                        Studio Address
                                    </h3>
                                    <p className="text-gray-700 mt-1 text-sm sm:text-base">
                                        Captain Market, Village Gharoli, <br className="hidden sm:block" />
                                        Mayur Vihar Phase-3, Delhi-110096
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Bakhiya Shibori Card */}
                        <div className="mt-8 md:mt-10 bg-[#14264c] rounded-[30px] p-6 sm:p-8 text-[#a9804f] relative overflow-hidden">
                            <div className="absolute top-0 right-0 w-40 h-40 bg-[#fafaef]/10 rounded-full blur-2xl"></div>
                            <h3 className="text-xl sm:text-2xl font-bold relative z-10">
                                Bakhiya Shibori
                            </h3>
                            <p className="mt-3 sm:mt-4 text-[#a9804f] leading-relaxed relative z-10 text-sm sm:text-base">
                                We craft luxury dye patterns with creativity, elegance,
                                and modern textile artistry.
                            </p>
                        </div>
                    </div>

                    {/* Message Form Card */}
                    <div className="bg-[#fafaef] p-6 sm:p-8 md:p-10 rounded-[35px] shadow-xl border border-[#14264c] flex flex-col h-full">
                        <h2 className="text-2xl sm:text-3xl font-bold text-[#14264c] mb-6 md:mb-8">
                            Send Message
                        </h2>

                        <form className="space-y-5 md:space-y-6 flex-grow flex flex-col">
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
                                <input
                                    type="text"
                                    placeholder="Your Name"
                                    className="w-full px-4 sm:px-5 py-3 sm:py-4 rounded-2xl border border-[#a9804f] outline-none focus:border-[#a9804f] focus:ring-2 focus:ring-[#a9804f]/20 transition duration-300 bg-white text-gray-800 placeholder-gray-400"
                                />
                                <input
                                    type="email"
                                    placeholder="Your Email"
                                    className="w-full px-4 sm:px-5 py-3 sm:py-4 rounded-2xl border border-[#a9804f] outline-none focus:border-[#a9804f] focus:ring-2 focus:ring-[#a9804f]/20 transition duration-300 bg-white text-gray-800 placeholder-gray-400"
                                />
                            </div>

                            <input
                                type="text"
                                placeholder="Subject"
                                className="w-full px-4 sm:px-5 py-3 sm:py-4 rounded-2xl border border-[#a9804f] outline-none focus:border-[#a9804f] focus:ring-2 focus:ring-[#a9804f]/20 transition duration-300 bg-white text-gray-800 placeholder-gray-400"
                            />

                            <textarea
                                rows={5}
                                placeholder="Write your message..."
                                className="w-full px-4 sm:px-5 py-3 sm:py-4 rounded-2xl border border-[#a9804f] outline-none focus:border-[#a9804f] focus:ring-2 focus:ring-[#a9804f]/20 transition duration-300 resize-none bg-white text-gray-800 placeholder-gray-400"
                            ></textarea>

                            <button
                                type="submit"
                                className="w-full bg-[#14264c] text-[#a9804f] py-3 sm:py-4 rounded-2xl text-base sm:text-lg font-semibold hover:scale-[1.02] active:scale-[0.98] transition duration-300 shadow-xl mt-2"
                            >
                                Send Message
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Contact;