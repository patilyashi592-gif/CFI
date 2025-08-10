import React, { useState } from 'react';
import Login from './Components/Login';
import SignUp from './Components/SignUp';
import HomePage from './Components/HomePage';
import MatchPredictorPage from './Components/MatchPredictorPage';
import FantasyRecommenderPage from './Components/FantasyRecommenderPage';
import ScorePredictorPage from './Components/ScorePredictorPage'; // Import new page
import Header from './Components/Header';

function App() {
  const [authPage, setAuthPage] = useState('login');
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [appPage, setAppPage] = useState('home'); // 'home', 'predictor', 'fantasy', 'score'

  const handleLogin = () => setIsLoggedIn(true);
  const handleLogout = () => {
    setIsLoggedIn(false);
    setAppPage('home');
  };

  const navigateAuth = (page) => setAuthPage(page);
  const navigateApp = (page) => setAppPage(page);

  if (isLoggedIn) {
    let pageComponent;
    switch (appPage) {
      case 'predictor':
        pageComponent = <MatchPredictorPage />;
        break;
      case 'fantasy':
        pageComponent = <FantasyRecommenderPage />;
        break;
      case 'score':
        pageComponent = <ScorePredictorPage />;
        break;
      default:
        pageComponent = <HomePage navigateTo={navigateApp} />;
    }

    return (
      <div className="min-h-screen bg-black text-white">
        <Header handleLogout={handleLogout} navigateTo={navigateApp} currentPage={appPage} />
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0">
          <div className="absolute top-[-50px] left-[-50px] w-72 h-72 bg-purple-600 rounded-full mix-blend-screen filter blur-3xl opacity-30 animate-blob"></div>
          <div className="absolute top-0 right-0 w-72 h-72 bg-cyan-400 rounded-full mix-blend-screen filter blur-3xl opacity-30 animate-blob animation-delay-2000"></div>
          <div className="absolute bottom-20 left-20 w-72 h-72 bg-pink-600 rounded-full mix-blend-screen filter blur-3xl opacity-30 animate-blob animation-delay-4000"></div>
        </div>
        {pageComponent}
      </div>
    );
  }

  return (
    <div>
      {authPage === 'login' ? (
        <Login navigateTo={navigateAuth} handleLogin={handleLogin} />
      ) : (
        <SignUp navigateTo={navigateAuth} handleLogin={handleLogin} />
      )}
    </div>
  );
}

export default App; 