import React from 'react';

const Experience = () => {
  const experiences = [
    {
      id: 1,
      title: 'Full Stack Developer',
      company: 'Cloudsky Technologies',
      period: 'Sep 2024 - Present',
      location: 'India',
      type: 'Full-time',
      responsibilities: [
        'Developed and maintained full-stack applications using React for the front-end and Laravel/PHP for the back-end',
        'Created PWA with offline capabilities, push notifications, and a custom virtual keyboard for attendance systems',
        'Built Laravel–React GPS tracking system integrating Traccar API and WebSockets for multi-institute live vehicle tracking'
      ],
      technologies: ['React', 'Laravel', 'PHP', 'PWA', 'WebSockets', 'Traccar API', 'JavaScript', 'MySQL'],
      achievements: [
        'Successfully implemented real-time GPS tracking for multiple institutes',
        'Developed offline-capable PWA improving user experience',
        'Integrated complex APIs for biometric attendance systems'
      ]
    }
  ];

  const skills = [
    { name: 'React Development', level: 90 },
    { name: 'Laravel/PHP', level: 95 },
    { name: 'PWA Development', level: 85 },
    { name: 'API Integration', level: 88 },
    { name: 'Real-time Applications', level: 82 },
    { name: 'Database Design', level: 80 }
  ];

  return (
    <section id="experience" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Professional Experience
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-purple-600 to-pink-600 mx-auto mb-6"></div>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            My journey in full-stack development and the impact I've made
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Experience Timeline */}
          <div className="lg:col-span-2">
            <div className="space-y-8">
              {experiences.map((exp) => (
                <div key={exp.id} className="relative">
                  {/* Timeline line */}
                  <div className="absolute left-4 top-12 bottom-0 w-0.5 bg-gradient-to-b from-purple-600 to-pink-600"></div>
                  
                  {/* Timeline dot */}
                  <div className="absolute left-2 top-8 w-4 h-4 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full border-4 border-white shadow-lg"></div>
                  
                  {/* Experience Card */}
                  <div className="ml-12 bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300">
                    <div className="flex flex-wrap items-start justify-between mb-4">
                      <div className="flex-1">
                        <h3 className="text-2xl font-bold text-gray-900 mb-1">{exp.title}</h3>
                        <h4 className="text-xl text-purple-600 font-semibold mb-2">{exp.company}</h4>
                        <div className="flex flex-wrap gap-4 text-sm text-gray-600">
                          <span className="flex items-center gap-1">
                            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                              <path fillRule="evenodd" d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zm0 5a1 1 0 000 2h8a1 1 0 100-2H6z" clipRule="evenodd" />
                            </svg>
                            {exp.period}
                          </span>
                          <span className="flex items-center gap-1">
                            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                              <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                            </svg>
                            {exp.location}
                          </span>
                          <span className="bg-green-100 text-green-800 px-2 py-1 rounded-full text-xs font-medium">
                            {exp.type}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Responsibilities */}
                    <div className="mb-6">
                      <h5 className="text-lg font-semibold text-gray-900 mb-3">Key Responsibilities</h5>
                      <ul className="space-y-2">
                        {exp.responsibilities.map((responsibility, index) => (
                          <li key={index} className="flex items-start text-gray-600">
                            <span className="w-2 h-2 bg-purple-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                            {responsibility}
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Technologies */}
                    <div className="mb-6">
                      <h5 className="text-lg font-semibold text-gray-900 mb-3">Technologies Used</h5>
                      <div className="flex flex-wrap gap-2">
                        {exp.technologies.map((tech, index) => (
                          <span key={index} className="bg-purple-100 text-purple-800 px-3 py-1 rounded-full text-sm font-medium">
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Achievements */}
                    <div>
                      <h5 className="text-lg font-semibold text-gray-900 mb-3">Key Achievements</h5>
                      <ul className="space-y-2">
                        {exp.achievements.map((achievement, index) => (
                          <li key={index} className="flex items-start text-gray-600">
                            <span className="w-2 h-2 bg-green-500 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                            {achievement}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Skills & Stats Sidebar */}
          <div className="space-y-8">
            {/* Experience Stats */}
            <div className="bg-white rounded-2xl p-6 shadow-lg">
              <h4 className="text-xl font-bold text-gray-900 mb-4">Experience Overview</h4>
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Total Experience</span>
                  <span className="font-semibold text-purple-600">12+ Months</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Current Role</span>
                  <span className="font-semibold text-gray-900">Full Stack Dev</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">GitHub Commits</span>
                  <span className="font-semibold text-green-600">200+</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Technologies</span>
                  <span className="font-semibold text-blue-600">8+</span>
                </div>
              </div>
            </div>

            {/* Core Skills */}
            <div className="bg-white rounded-2xl p-6 shadow-lg">
              <h4 className="text-xl font-bold text-gray-900 mb-4">Core Skills</h4>
              <div className="space-y-4">
                {skills.map((skill, index) => (
                  <div key={index}>
                    <div className="flex justify-between items-center mb-1">
                      <span className="text-sm font-medium text-gray-700">{skill.name}</span>
                      <span className="text-sm font-medium text-purple-600">{skill.level}%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div 
                        className="bg-gradient-to-r from-purple-600 to-pink-600 h-2 rounded-full transition-all duration-1000 ease-out"
                        style={{ width: `${skill.level}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>

        {/* Call to Action */}
        <div className="text-center mt-16">
          <p className="text-gray-600 mb-6">
            Looking for a dedicated full-stack developer?
          </p>
          <button
            onClick={() => document.getElementById('contact').scrollIntoView({ behavior: 'smooth' })}
            className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-8 py-3 rounded-full font-semibold hover:from-purple-700 hover:to-pink-700 transition-all duration-300 hover:scale-105 hover:shadow-lg"
          >
            Let's Discuss Opportunities
          </button>
        </div>
      </div>
    </section>
  );
};

export default Experience;
