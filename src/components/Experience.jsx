import React from 'react';

export default function Experience() {
  const experiences = [
    // {
    //   id: 1,
    //   title: "Full Stack Developer",
    //   company: "Tech Solutions Inc.",
    //   period: "2023 - Present",
    //   location: "Bangalore, India",
    //   description: "Developed and maintained web applications using React, Node.js, and MongoDB. Collaborated with cross-functional teams to deliver high-quality software solutions.",
    //   achievements: [
    //     "Led development of 3 major client projects",
    //     "Improved application performance by 40%",
    //     "Mentored 2 junior developers",
    //     "Implemented CI/CD pipelines"
    //   ],
    //   technologies: ["React", "Node.js", "MongoDB", "AWS", "Docker"]
    // }
  ];

  const education = [
    {
      id: 1,
      degree: "Bachelors of Engineering",
      institution: "Cambridge Institute of Technology",
      period: "2022-2026",
      location: "Bangalore, India",
      description: "Graduating with computer science and engineering.",
      achievements: [
        "First Class with Distinction",
        "Final Year Project: AI -chatbot for college specified",
        "Participated in hackathons"
      ]
    }
  ];

  const certifications = [
    {
      id: 1,
      name: "Full Stack MERN Developer",
      issuer: "Apna College",
      date: "2024",
      credential: "682b7547cf60a45cf306c806"
    },
    {
      id: 2,
      name: "Python Foundation Certification",
      issuer: "Infosys",
      date: "2022",
      credential: "Please check in resume",
    },
    {
      id: 3,
      name: "Java Foundation Certification",
      issuer: "Infosys",
      date: "2022",
      credential: "Please check in resume",
    }
  ];

  return (
    <section id="experience" className="py-20 bg-white dark:bg-gray-900">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
            Experience & Education
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-purple-600 mx-auto mb-4"></div>
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            My professional journey and educational background that shaped my development career.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Work Experience */}
          <div>
            <h3 className="text-3xl font-bold text-gray-900 dark:text-white mb-8">
              Work Experience
            </h3>
            <h3 className="text-3xl font-bold text-gray-900 dark:text-white mb-8">Fresher</h3>
            <p className="test-2xl text-blue-500">Looking for oppurtunities</p>
            <div className="space-y-8">
              {experiences.map((exp, index) => (
                <div key={exp.id} className="relative">
                  {/* Timeline line */}
                  {index < experiences.length - 1 && (
                    <div className="absolute left-6 top-16 bottom-0 w-0.5 bg-gray-200 dark:bg-gray-700"></div>
                  )}
                  
                  <div className="flex items-start space-x-6">
                    {/* Timeline dot */}
                    <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full flex items-center justify-center">
                      <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2-2v2m8 0V6a2 2 0 012 2v6a2 2 0 01-2 2H8a2 2 0 01-2-2V8a2 2 0 012-2V6" />
                      </svg>
                    </div>

                    {/* Content */}
                    <div className="flex-1 bg-gray-50 dark:bg-gray-800 rounded-xl p-6 shadow-lg">
                      <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-3">
                        <h4 className="text-xl font-bold text-gray-900 dark:text-white">
                          {exp.title}
                        </h4>
                        <span className="text-sm text-gray-500 dark:text-gray-400 mt-1 md:mt-0">
                          {exp.period}
                        </span>
                      </div>
                      <p className="text-blue-600 dark:text-blue-400 font-medium mb-2">
                        {exp.company}
                      </p>
                      <p className="text-gray-600 dark:text-gray-300 text-sm mb-3">
                        📍 {exp.location}
                      </p>
                      <p className="text-gray-600 dark:text-gray-300 mb-4">
                        {exp.description}
                      </p>
                      
                      {/* Achievements */}
                      <div className="mb-4">
                        <h5 className="text-sm font-semibold text-gray-900 dark:text-white mb-2">
                          Key Achievements:
                        </h5>
                        <ul className="space-y-1">
                          {exp.achievements.map((achievement, idx) => (
                            <li key={idx} className="text-sm text-gray-600 dark:text-gray-300 flex items-start">
                              <span className="text-blue-600 mr-2">•</span>
                              {achievement}
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Technologies */}
                      <div className="flex flex-wrap gap-2">
                        {exp.technologies.map((tech, idx) => (
                          <span key={idx} className="px-3 py-1 bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 text-xs rounded-full">
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Education & Certifications */}
          <div className="space-y-12">
            {/* Education */}
            <div>
              <h3 className="text-3xl font-bold text-gray-900 dark:text-white mb-8">
                Education
              </h3>
              <div className="bg-gray-50 dark:bg-gray-800 rounded-xl p-6 shadow-lg">
                {education.map((edu) => (
                  <div key={edu.id}>
                    <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-3">
                      <h4 className="text-xl font-bold text-gray-900 dark:text-white">
                        {edu.degree}
                      </h4>
                      <span className="text-sm text-gray-500 dark:text-gray-400 mt-1 md:mt-0">
                        {edu.period}
                      </span>
                    </div>
                    <p className="text-blue-600 dark:text-blue-400 font-medium mb-2">
                      {edu.institution}
                    </p>
                    <p className="text-gray-600 dark:text-gray-300 text-sm mb-3">
                      📍 {edu.location}
                    </p>
                    <p className="text-gray-600 dark:text-gray-300 mb-4">
                      {edu.description}
                    </p>
                    
                    <div>
                      <h5 className="text-sm font-semibold text-gray-900 dark:text-white mb-2">
                        Achievements:
                      </h5>
                      <ul className="space-y-1">
                        {edu.achievements.map((achievement, idx) => (
                          <li key={idx} className="text-sm text-gray-600 dark:text-gray-300 flex items-start">
                            <span className="text-green-600 mr-2">•</span>
                            {achievement}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Certifications */}
            <div>
              <h3 className="text-3xl font-bold text-gray-900 dark:text-white mb-8">
                Certifications
              </h3>
              <div className="space-y-4">
                {certifications.map((cert) => (
                  <div key={cert.id} className="bg-gray-50 dark:bg-gray-800 rounded-xl p-6 shadow-lg">
                    <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-2">
                      <h4 className="text-lg font-bold text-gray-900 dark:text-white">
                        {cert.name}
                      </h4>
                      <span className="text-sm text-gray-500 dark:text-gray-400 mt-1 md:mt-0">
                        {cert.date}
                      </span>
                    </div>
                    <p className="text-blue-600 dark:text-blue-400 font-medium mb-1">
                      {cert.issuer}
                    </p>
                    <p className="text-gray-600 dark:text-gray-300 text-sm">
                      Credential ID: {cert.credential}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Download Resume CTA */}
        <div className="mt-16 text-center">
          <div className="bg-gradient-to-r from-green-50 to-blue-50 dark:from-gray-800 dark:to-gray-700 rounded-2xl p-8">
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
              Want to Know More?
            </h3>
            <p className="text-gray-600 dark:text-gray-300 mb-6 max-w-2xl mx-auto">
              Download my detailed resume to learn more about my experience, skills, and achievements.
            </p>
            <a
              href="./kushal_resume(1).pdf"
              className="inline-flex items-center px-8 py-3 bg-gradient-to-r from-green-600 to-blue-600 text-white font-semibold rounded-full hover:shadow-lg transform hover:-translate-y-1 transition-all duration-300"
            >
              <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
              Download Resume
            </a>
          </div>
        </div>
      </div>
    </section>
  );
} 