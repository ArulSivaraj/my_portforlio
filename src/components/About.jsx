import React from 'react';

const About = () => {
    const stats = [
        { number: '5+', label: 'Web Projects Built' },
        { number: '1+', label: 'Years Industry Experience' },
        { number: '5+', label: 'Technologies Mastered' },
        { number: '3+', label: 'Certifications Earned' }
    ];

    return (
        <section id="about" className="py-20 bg-white">
            <div className="max-w-7xl mx-auto px-6">
                <div className="text-center mb-16">
                    <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
                        About Me
                    </h2>
                    <div className="w-24 h-1 bg-gradient-to-r from-purple-600 to-pink-600 mx-auto"></div>
                </div>

                <div className="grid lg:grid-cols-2 gap-12 items-center">
                    {/* Content */}
                    <div>
                        <h3 className="text-2xl font-bold text-gray-900 mb-6">
                            Hi! I'm Arul Sivaraj, a passionate Full Stack Developer
                        </h3>
                        <div className="space-y-4 text-gray-600 leading-relaxed">
                            <p>
                                With over 1 year of experience in web development, I specialize in creating
                                modern, responsive, and user-friendly web applications. My journey started with a
                                curiosity about how websites work, and it has evolved into a passion for crafting
                                digital experiences that make a difference.
                            </p>
                            <p>
                                I love working with the latest technologies and frameworks, always staying
                                up-to-date with industry trends. When I'm not coding, you can find me exploring
                                new design patterns, contributing to open-source projects, or mentoring fellow developers.
                            </p>
                            <p>
                                My approach combines technical expertise with creative problem-solving,
                                ensuring that every project I work on is not just functional, but also
                                aesthetically pleasing and user-centric.
                            </p>
                        </div>

                        {/* Skills Overview */}
                        <div className="mt-8">
                            <h4 className="text-lg font-semibold text-gray-900 mb-4">What I Do</h4>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div className="flex items-center space-x-3">
                                    <div className="w-2 h-2 bg-purple-600 rounded-full"></div>
                                    <span className="text-gray-600">Frontend Development</span>
                                </div>
                                <div className="flex items-center space-x-3">
                                    <div className="w-2 h-2 bg-pink-600 rounded-full"></div>
                                    <span className="text-gray-600">Backend Development</span>
                                </div>
                                <div className="flex items-center space-x-3">
                                    <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                                    <span className="text-gray-600">UI/UX Design</span>
                                </div>
                                <div className="flex items-center space-x-3">
                                    <div className="w-2 h-2 bg-green-600 rounded-full"></div>
                                    <span className="text-gray-600">API Development & Integration</span>
                                </div>
                            </div>
                        </div>

                        <div className="mt-8 flex flex-wrap gap-4">
                            <a 
                                href="/Arul Sivaraj resume.docx"
                                download="Arul_Sivaraj_Resume.docx"
                                className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-8 py-3 rounded-full font-semibold hover:from-purple-700 hover:to-pink-700 transition-all duration-300 hover:scale-105 hover:shadow-lg inline-flex items-center gap-2"
                            >
                                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                                    <path fillRule="evenodd" d="M3 17a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm3.293-7.707a1 1 0 011.414 0L9 10.586V3a1 1 0 112 0v7.586l1.293-1.293a1 1 0 111.414 1.414l-3 3a1 1 0 01-1.414 0l-3-3a1 1 0 010-1.414z" clipRule="evenodd" />
                                </svg>
                                Download CV (Word)
                            </a>
                            <a 
                                href="/Arul Sivaraj resume.pdf"
                                download="Arul_Sivaraj_Resume.pdf"
                                className="bg-gradient-to-r from-blue-600 to-cyan-600 text-white px-8 py-3 rounded-full font-semibold hover:from-blue-700 hover:to-cyan-700 transition-all duration-300 hover:scale-105 hover:shadow-lg inline-flex items-center gap-2"
                            >
                                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                                    <path fillRule="evenodd" d="M3 17a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm3.293-7.707a1 1 0 011.414 0L9 10.586V3a1 1 0 112 0v7.586l1.293-1.293a1 1 0 111.414 1.414l-3 3a1 1 0 01-1.414 0l-3-3a1 1 0 010-1.414z" clipRule="evenodd" />
                                </svg>
                                Download CV (PDF)
                            </a>
                        </div>
                    </div>

                    {/* Image and Stats */}
                    <div className="text-center">
                        {/* Profile Image */}
                        <div className="mb-8 flex justify-center">
                            <div className="relative">
                                <div className="w-80 h-80 rounded-full bg-gradient-to-r from-purple-400 to-pink-400 p-1">
                                    <img
                                        src="/Arul sivaraj.jpg"
                                        alt="Arul Sivaraj - Full Stack Developer"
                                        className="w-full h-full rounded-full object-cover shadow-2xl"
                                    />
                                </div>
                                {/* Floating elements */}
                                <div className="absolute -top-4 -right-4 w-8 h-8 bg-yellow-400 rounded-full animate-bounce animation-delay-1000"></div>
                                <div className="absolute -bottom-4 -left-4 w-6 h-6 bg-blue-400 rounded-full animate-bounce animation-delay-2000"></div>
                                <div className="absolute top-1/2 -left-8 w-4 h-4 bg-green-400 rounded-full animate-bounce"></div>
                            </div>
                        </div>

                        {/* Stats */}
                        <div className="grid grid-cols-2 gap-6">
                            {stats.map((stat, index) => (
                                <div key={index} className="text-center">
                                    <div className="text-3xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent mb-2">
                                        {stat.number}
                                    </div>
                                    <div className="text-gray-600 text-sm">{stat.label}</div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default About;
