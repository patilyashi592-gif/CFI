import React from 'react';

const Header = ({ handleLogout, navigateTo, currentPage }) => {
  return (
    <header className="fixed top-0 left-0 right-0 z-40 bg-black/30 backdrop-blur-lg">
      <div className="container mx-auto px-6 py-4 flex justify-between items-center">
        <div className="text-2xl font-bold text-white tracking-wider">
          <span className="bg-gradient-to-r from-cyan-400 to-purple-500 text-transparent bg-clip-text">
            CFI Model
          </span>
        </div>
        <nav className="flex items-center space-x-4">
          {/* This is the logic for the back button */}
          {currentPage !== 'home' && (
            <button
              onClick={() => navigateTo('home')}
              className="text-gray-300 hover:text-white transition-colors duration-300"
            >
              &larr; Back to Home
            </button>
          )}
          <button
            onClick={handleLogout}
            className="bg-pink-600 text-white font-bold py-2 px-6 rounded-full hover:bg-pink-500 transition-all duration-300 shadow-lg shadow-pink-500/30 transform hover:scale-105"
          >
            Log Out
          </button>
        </nav>
      </div>
    </header>
  );
};

export default Header;