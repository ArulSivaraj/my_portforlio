import React from 'react';

const Skills = () => {
    const skillCategories = [
        {
            title: 'Front-End',
            skills: [
                { name: 'HTML5', level: 95, icon: '🌐' },
                { name: 'CSS3', level: 90, icon: '🎨' },
                { name: 'JavaScript (ES6+)', level: 90, icon: '📜' },
                { name: 'React.js', level: 85, icon: '⚛️' },
                { name: 'MapLibre', level: 80, icon: '🗺️' },
                { name: 'MUI', level: 75, icon: '🎯' },
                { name: 'TailwindCSS', level: 75, icon: '🌊' }
            ]
        },
        {
            title: 'Back-End',
            skills: [
                { name: 'PHP', level: 85, icon: '🐘' }, // elephant = PHP
                { name: 'Laravel', level: 90, icon: '🌶️' }, // chili pepper for hot framework
                { name: 'Node.js', level: 80, icon: '🌲' }, // tree for Node
                { name: 'Express.js', level: 75, icon: '🚂' },
                { name: 'Python', level: 80, icon: '🐍' }
            ]
        },
        {
            title: 'Databases',
            skills: [
                { name: 'MySQL', level: 90, icon: '🐬' }, // dolphin = MySQL logo
                { name: 'MongoDB', level: 75, icon: '🍃' },
                { name: 'SQL', level: 85, icon: '📊' }
            ]
        },
        {
            title: 'Tools & Platforms',
            skills: [
                { name: 'Git', level: 90, icon: '🔀' },
                { name: 'GitHub', level: 85, icon: '🐙' }, // Octocat
                { name: 'REST APIs', level: 85, icon: '🔗' },
                { name: 'WebSockets', level: 80, icon: '🔌' },
                { name: 'Traccar Integration', level: 75, icon: '🛰️' },
                { name: 'MS Office', level: 85, icon: '📑' },
                { name: 'Canva', level: 80, icon: '🎨' }
            ]
        },
        {
            title: 'Specialized Skills',
            skills: [
                { name: 'PWA Development', level: 85, icon: '📱' },
                { name: 'Real-time GPS Tracking', level: 80, icon: '📡' },
                { name: 'PDF Generation', level: 75, icon: '📄' },
                { name: 'Virtual Keyboards', level: 70, icon: '⌨️' },
                { name: 'Local Print Servers', level: 75, icon: '🖨️' }
            ]
        }
    ];


    const achievements = [
        {
            title: 'Cloud Computing Basics',
            issuer: 'Coursera (LearnQuest)',
            year: '2024',
            icon: '☁️'
        },
        {
            title: 'Graphic Designing',
            issuer: 'Digit Info Solutions',
            year: '2024',
            icon: '🎨'
        },
        {
            title: 'Basic Python Programming',
            issuer: 'Blue Line Ctech',
            year: '2023',
            icon: '🐍'
        },
        {
            title: 'JavaScript Certified Course',
            issuer: 'Programming Hub',
            year: '2023',
            icon: '💻'
        }
    ];

    return (
        <section id="skills" className="py-20 bg-gray-50">
            <div className="max-w-7xl mx-auto px-6">
                <div className="text-center mb-16">
                    <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
                        Skills & Expertise
                    </h2>
                    <div className="w-24 h-1 bg-gradient-to-r from-purple-600 to-pink-600 mx-auto mb-6"></div>
                    <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                        A comprehensive overview of my technical skills and certifications
                    </p>
                </div>

                {/* Skills Grid */}
                <div className="grid lg:grid-cols-3 gap-8 mb-16">
                    {skillCategories.map((category, categoryIndex) => (
                        <div key={categoryIndex} className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow duration-300">
                            <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">
                                {category.title}
                            </h3>
                            <div className="space-y-6">
                                {category.skills.map((skill, skillIndex) => (
                                    <div key={skillIndex} className="group">
                                        <div className="flex items-center justify-between mb-2">
                                            <div className="flex items-center space-x-2">
                                                <span className="text-lg">{skill.icon}</span>
                                                <span className="font-medium text-gray-700">{skill.name}</span>
                                            </div>
                                            <span className="text-sm font-semibold text-purple-600">{skill.level}%</span>
                                        </div>
                                        <div className="w-full bg-gray-200 rounded-full h-2 overflow-hidden">
                                            <div
                                                className="h-full bg-gradient-to-r from-purple-600 to-pink-600 rounded-full transition-all duration-1000 ease-out group-hover:animate-pulse"
                                                style={{ width: `${skill.level}%` }}
                                            ></div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>

                {/* Certifications */}
                <div className="bg-white rounded-2xl p-8 shadow-lg">
                    <h3 className="text-2xl font-bold text-gray-900 mb-8 text-center">
                        Certifications & Achievements
                    </h3>
                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {achievements.map((achievement, index) => (
                            <div key={index} className="text-center p-6 rounded-xl bg-gradient-to-br from-purple-50 to-pink-50 hover:from-purple-100 hover:to-pink-100 transition-all duration-300 hover:scale-105">
                                <div className="text-4xl mb-4">{achievement.icon}</div>
                                <h4 className="font-semibold text-gray-900 mb-2">{achievement.title}</h4>
                                <p className="text-sm text-gray-600 mb-1">{achievement.issuer}</p>
                                <p className="text-xs text-purple-600 font-medium">{achievement.year}</p>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Tech Stack Visualization */}
                <div className="mt-16 text-center">
                    <h3 className="text-2xl font-bold text-gray-900 mb-8">
                        My Tech Stack
                    </h3>
                    <div className="flex flex-wrap justify-center gap-4">
                        {['Laravel', 'React.js', 'PHP', 'Node.js', 'JavaScript', 'Python', 'MySQL', 'MongoDB', 'HTML5', 'CSS3', 'Git', 'WebSockets', 'REST APIs', 'MapLibre', 'PWA'].map((tech, index) => (
                            <div key={index} className="bg-white px-4 py-2 rounded-full shadow-md hover:shadow-lg transition-shadow duration-300 hover:scale-105 transform">
                                <span className="text-gray-700 font-medium">{tech}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Skills;
