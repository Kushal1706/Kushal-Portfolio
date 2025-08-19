import React from 'react';

export default function Skills() {
  const skillCategories = [
    {
      title: "Frontend Development",
      skills: [
        "React.js",
        "JavaScript", 
        "HTML5",
        "CSS3",
        "Tailwind CSS",
        "Material UI"
      ]
    },
    {
      title: "Backend Development",
      skills: [
        "Node.js",
        "Express.js",
        "MongoDB",
        "MySQL"
      ]
    },
    {
      title: "Tools & Technologies",
      skills: [
        "Git & GitHub",
        "VS Code",
        "Figma",
        "Postman"
      ]
    }
  ];

  return (
    <section id="skills" className="py-20 bg-white dark:bg-gray-900">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
            Skills & Expertise
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-purple-600 mx-auto mb-4"></div>
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            I've developed a diverse skill set through hands-on experience and continuous learning. 
            Here's what I bring to every project.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {skillCategories.map((category, categoryIndex) => (
            <div key={categoryIndex} className="bg-gray-50 dark:bg-gray-800 rounded-2xl p-8 shadow-lg">
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6 text-center">
                {category.title}
              </h3>
              <div className="grid grid-cols-2 gap-3">
                {category.skills.map((skill, skillIndex) => (
                  <div
                    key={skillIndex}
                    className="bg-white dark:bg-gray-700 p-3 rounded-lg text-center hover:shadow-md transition-shadow duration-300"
                  >
                    <span className="text-gray-700 dark:text-gray-300 font-medium text-sm">
                      {skill}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Additional Skills */}
        <div className="mt-16">
          <h3 className="text-3xl font-bold text-gray-900 dark:text-white text-center mb-8">
            Other Skills & Interests
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {[
              "Responsive Design", "UI/UX Design", "Agile/Scrum", "Testing", 
              "Performance Optimization", "SEO", "Accessibility", "Cross-browser Compatibility",
              "State Management", "Component Libraries", "Build Tools", "CI/CD"
            ].map((skill, index) => (
              <div
                key={index}
                className="bg-white dark:bg-gray-800 p-4 rounded-xl shadow-md text-center hover:shadow-lg transition-shadow duration-300"
              >
                <span className="text-gray-700 dark:text-gray-300 font-medium text-sm">
                  {skill}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Learning Section */}
        <div className="mt-16 bg-gradient-to-r from-blue-50 to-purple-50 dark:from-gray-800 dark:to-gray-700 rounded-2xl p-8">
          <div className="text-center">
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
              Currently Learning
            </h3>
            <p className="text-gray-600 dark:text-gray-300 mb-6">
              I'm always expanding my knowledge and staying up-to-date with the latest technologies.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              {[
                { name: "GenAI", icon: "⚡" },
                { name: "Python", icon: "🐍" },
                { name: "Machine Learning", icon: "🤖" },
                { name: "Blockchain", icon: "🔗" }
              ].map((tech, index) => (
                <div
                  key={index}
                  className="bg-white dark:bg-gray-700 px-4 py-2 rounded-full shadow-md flex items-center space-x-2"
                >
                  <span className="text-xl">{tech.icon}</span>
                  <span className="text-gray-700 dark:text-gray-300 font-medium">
                    {tech.name}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
} 