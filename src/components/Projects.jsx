import React, { useState } from 'react';

const Projects = () => {
  const [activeCategory, setActiveCategory] = useState('All');

  const categories = ['All', 'Full Stack', 'API Integration', 'Python Apps', 'Fun Projects'];

  const projects = [
    {
      id: 1,
      title: 'Institute GPS Tracking Portal',
      category: 'Full Stack',
      description: 'A comprehensive GPS tracking system for educational institutes with real-time vehicle monitoring, route management, and multi-institute support using modern web technologies.',
      image: '/api/placeholder/400/250',
      technologies: ['Laravel', 'React', 'WebSockets', 'MapLibre', 'Traccar API'],
      featured: true
    },
    {
      id: 2,
      title: 'Local Silent Print Server',
      category: 'API Integration',
      description: 'Cross-platform local print agent enabling instant, silent PDF printing from Progressive Web Applications without user intervention.',
      image: '/api/placeholder/400/250',
      technologies: ['Node.js', 'Express.js', 'PDF Processing', 'PWA Integration'],
      featured: true
    },
    {
      id: 3,
      title: 'Biometric Attendance Sync',
      category: 'API Integration',
      description: 'Advanced API integration system to fetch and store CAMS biometric logs with real-time attendance dashboard and automated sync capabilities.',
      image: '/api/placeholder/400/250',
      technologies: ['Laravel', 'API Integration', 'Real-time Dashboard', 'Database Sync'],
      featured: true
    },
    {
      id: 4,
      title: 'Voice Assistant',
      category: 'Python Apps',
      description: 'Intelligent speech recognition system for voice-based commands with natural language processing and command execution capabilities.',
      image: '/api/placeholder/400/250',
      technologies: ['Python', 'Speech Recognition', 'NLP', 'Voice Commands'],
      featured: false
    },
    {
      id: 5,
      title: 'Language Translator',
      category: 'Python Apps',
      description: 'Multi-language translation application utilizing Google Translate API for seamless text translation across multiple language pairs.',
      image: '/api/placeholder/400/250',
      technologies: ['Python', 'Google Translate API', 'Multi-language Support', 'GUI'],
      featured: false
    },
    {
      id: 6,
      title: 'Simple Meme Creator',
      category: 'Fun Projects',
      description: 'Interactive web application for creating custom memes with text overlay, image editing features, and social media sharing capabilities.',
      image: '/api/placeholder/400/250',
      technologies: ['JavaScript', 'HTML5 Canvas', 'CSS3', 'Image Processing'],
      featured: false
    },
    {
      id: 7,
      title: 'Personal Portfolio Website',
      category: 'Web Development',
      description: 'A modern, responsive React portfolio showcasing my skills, experience, and projects. Features smooth animations, interactive components, and optimized performance.',
      image: '/api/placeholder/400/250',
      technologies: ['React', 'Tailwind CSS', 'JavaScript', 'Responsive Design'],
      featured: true
    }
  ];

  const filteredProjects = activeCategory === 'All' 
    ? projects 
    : projects.filter(project => project.category === activeCategory);

  return (
    <section id="projects" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Featured Projects
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-purple-600 to-pink-600 mx-auto mb-6"></div>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            A showcase of my recent work and creative projects
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-6 py-2 rounded-full font-medium transition-all duration-300 ${
                activeCategory === category
                  ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-lg'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project) => (
            <div key={project.id} className="group relative bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2">
              {project.featured && (
                <div className="absolute top-4 left-4 z-10 bg-gradient-to-r from-purple-600 to-pink-600 text-white px-3 py-1 rounded-full text-xs font-semibold">
                  Featured
                </div>
              )}

              {/* Project Image */}
              <div className="relative overflow-hidden bg-gradient-to-br from-purple-100 to-pink-100 h-48">
                <div className="absolute inset-0 flex items-center justify-center text-6xl font-bold text-purple-300">
                  {project.title.charAt(0)}
                </div>
                <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-20 transition-all duration-300"></div>
              </div>

              {/* Project Content */}
              <div className="p-6">
                <div className="mb-2">
                  <span className="inline-block bg-purple-100 text-purple-800 text-xs font-semibold px-2 py-1 rounded">
                    {project.category}
                  </span>
                </div>
                
                <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-purple-600 transition-colors">
                  {project.title}
                </h3>
                
                <p className="text-gray-600 mb-4 line-clamp-3">
                  {project.description}
                </p>

                {/* Technologies */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.technologies.slice(0, 3).map((tech, index) => (
                    <span key={index} className="bg-gray-100 text-gray-600 text-xs px-2 py-1 rounded">
                      {tech}
                    </span>
                  ))}
                  {project.technologies.length > 3 && (
                    <span className="bg-gray-100 text-gray-600 text-xs px-2 py-1 rounded">
                      +{project.technologies.length - 3} more
                    </span>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Call to Action */}
        <div className="text-center mt-16">
          <p className="text-gray-600 mb-6">
            Interested in working together or want to see more projects?
          </p>
          <button
            onClick={() => document.getElementById('contact').scrollIntoView({ behavior: 'smooth' })}
            className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-8 py-3 rounded-full font-semibold hover:from-purple-700 hover:to-pink-700 transition-all duration-300 hover:scale-105 hover:shadow-lg"
          >
            Let's Work Together
          </button>
        </div>
      </div>
    </section>
  );
};

export default Projects;
