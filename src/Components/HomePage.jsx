import React from 'react';

// Reusable Icon component for the cards
const Icon = ({ path, className = "w-6 h-6" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d={path} />
  </svg>
);

// Reusable NeonCard component
const NeonCard = ({ title, description, iconPath, onClick }) => (
    <div onClick={onClick} className={`neon-border-card relative p-8 bg-slate-900/50 backdrop-blur-sm rounded-2xl overflow-hidden shadow-lg transition-all duration-500 hover:shadow-cyan-500/50 hover:-translate-y-2 ${onClick ? 'cursor-pointer' : ''}`}>
        <div className="relative z-10">
            <div className="mb-4 text-cyan-400">
                <Icon path={iconPath} className="w-12 h-12" />
            </div>
            <h3 className="text-2xl font-bold text-white mb-3">{title}</h3>
            <p className="text-gray-400">{description}</p>
        </div>
    </div>
);

const HomePage = ({ navigateTo }) => {
  return (
    <main className="relative z-10 container mx-auto px-6 pt-32 pb-16">
        <section className="text-center mb-20">
          <h1 className="text-5xl md:text-7xl font-extrabold mb-4 leading-tight">
            <span className="bg-gradient-to-r from-cyan-400 via-purple-500 to-pink-500 text-transparent bg-clip-text animate-gradient-x">
              Cricket Forecasting & Intelligence
            </span>
          </h1>
          <p className="text-lg md:text-xl text-gray-300 max-w-3xl mx-auto">
            An advanced AI model leveraging machine learning and Gemini API integration to deliver unparalleled insights into the world of cricket.
          </p>
        </section>
        <section className="grid md:grid-cols-2 lg:grid-cols-2 gap-8">
            <NeonCard
              title="IPL Match Outcome Predictor"
              description="Predict which team is more likely to win using ML models trained on historical data, adjusted for live conditions and player form by the Gemini API."
              iconPath="M3 13.5l18-9-12 12H3v-3z"
              onClick={() => navigateTo('predictor')}
            />
            <NeonCard
              title="Fantasy Team Recommender"
              description="Get the best player suggestions for fantasy leagues. Our AI ranks players based on stats, form, venue, and opponent weaknesses to recommend the optimal XI."
              iconPath="M18 18.75h-1.5a.75.75 0 000 1.5h1.5a.75.75 0 000-1.5zM18.75 12a.75.75 0 00-1.5 0v4.5a.75.75 0 001.5 0v-4.5zM12 12.75a.75.75 0 000 1.5h3a.75.75 0 000-1.5h-3zM12 5.25a.75.75 0 000 1.5h9a.75.75 0 000-1.5h-9zM4.5 9.75a.75.75 0 000 1.5h3a.75.75 0 000-1.5h-3zM4.5 5.25a.75.75 0 000 1.5h3a.75.75 0 000-1.5h-3zM4.5 14.25a.75.75 0 000 1.5h3a.75.75 0 000-1.5h-3z"
              onClick={() => navigateTo('fantasy')}
            />
            <NeonCard
              title="IPL Score Predictor"
              description="Forecast the total score for a batting side using regression models and scenario simulations for Powerplay, middle, and death overs."
              iconPath="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
              onClick={() => navigateTo('score')}
            />
            <NeonCard
              title="Player Stats & Intelligence"
              description="Access detailed insights on any player, including batting averages, strike rates, bowling economy, and head-to-head records in specific contexts."
              iconPath="M17.982 18.725A7.488 7.488 0 0012 15.75a7.488 7.488 0 00-5.982 2.975m11.963 0a9 9 0 10-11.963 0m11.963 0A8.966 8.966 0 0112 21a8.966 8.966 0 01-5.982-2.275M15 9.75a3 3 0 11-6 0 3 3 0 016 0z"
            />
        </section>
    </main>
  );
};

export default HomePage;