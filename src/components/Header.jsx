import React, { useState } from 'react';

export default function Header({ darkMode, setDarkMode }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="fixed w-full bg-white/90 dark:bg-gray-900/90 backdrop-blur-md text-gray-900 dark:text-white shadow-lg z-50">
      <div className="container mx-auto flex items-center justify-between p-4">
        {/* Logo / Name */}
        <h1 className="text-2xl font-bold tracking-wide bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
          Kushal S
        </h1>

        {/* Desktop nav */}
        <nav className="hidden md:flex space-x-8 text-lg font-medium">
          <a href="#home" className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors duration-300">Home</a>
          <a href="#about" className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors duration-300">About</a>
          <a href="#skills" className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors duration-300">Skills</a>
          <a href="#projects" className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors duration-300">Projects</a>
          <a href="#experience" className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors duration-300">Experience</a>
          <a href="#contact" className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors duration-300">Contact</a>
          <button 
            onClick={() => setDarkMode(!darkMode)}
            aria-label="Toggle Dark Mode"
            className="ml-4 p-2 rounded-full bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors duration-300"
          >
            {darkMode ? (
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-yellow-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m8.485-8.485h-1m-14 0h-1m12.364-5.364l-.707.707M6.343 17.657l-.707.707m12.728 0l-.707-.707M6.343 6.343l-.707-.707M12 7a5 5 0 100 10 5 5 0 000-10z" />
              </svg>
            ) : (
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-800 dark:text-gray-200" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12.79A9 9 0 1111.21 3a7 7 0 109.79 9.79z" />
              </svg>
            )}
          </button>
        </nav>

        {/* Mobile hamburger button */}
        <button
          className="md:hidden focus:outline-none"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle menu"
        >
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            {isOpen ? (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M6 18L18 6M6 6l12 12"
              />
            ) : (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M4 6h16M4 12h16M4 18h16"
              />
            )}
          </svg>
        </button>
      </div>

      {/* Mobile menu */}
      {isOpen && (
        <nav className="md:hidden bg-white/95 dark:bg-gray-900/95 backdrop-blur-md px-6 py-4 space-y-4 font-medium text-lg border-t border-gray-200 dark:border-gray-700">
          <a href="#home" className="block hover:text-blue-600 dark:hover:text-blue-400 transition-colors duration-300" onClick={() => setIsOpen(false)}>Home</a>
          <a href="#about" className="block hover:text-blue-600 dark:hover:text-blue-400 transition-colors duration-300" onClick={() => setIsOpen(false)}>About</a>
          <a href="#skills" className="block hover:text-blue-600 dark:hover:text-blue-400 transition-colors duration-300" onClick={() => setIsOpen(false)}>Skills</a>
          <a href="#projects" className="block hover:text-blue-600 dark:hover:text-blue-400 transition-colors duration-300" onClick={() => setIsOpen(false)}>Projects</a>
          <a href="#experience" className="block hover:text-blue-600 dark:hover:text-blue-400 transition-colors duration-300" onClick={() => setIsOpen(false)}>Experience</a>
          <a href="#contact" className="block hover:text-blue-600 dark:hover:text-blue-400 transition-colors duration-300" onClick={() => setIsOpen(false)}>Contact</a>
          <div className="flex items-center justify-between pt-2">
            <span className="text-sm text-gray-600 dark:text-gray-400">Theme:</span>
            <button 
              onClick={() => setDarkMode(!darkMode)}
              aria-label="Toggle Dark Mode"
              className="p-2 rounded-full bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors duration-300"
            >
              {darkMode ? (
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-yellow-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m8.485-8.485h-1m-14 0h-1m12.364-5.364l-.707.707M6.343 17.657l-.707.707m12.728 0l-.707-.707M6.343 6.343l-.707-.707M12 7a5 5 0 100 10 5 5 0 000-10z" />
                </svg>
              ) : (
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-800 dark:text-gray-200" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12.79A9 9 0 1111.21 3a7 7 0 109.79 9.79z" />
                </svg>
              )}
            </button>
          </div>
        </nav>
      )}
    </header>
  );
}
