import React, { useState, useEffect } from 'react';

// --- New Components for Decoration ---

// A dictionary for team colors and simple logos
const teamDetails = {
    "MI": { color: "#006CB7", logo: "MI" },
    "SRH": { color: "#FF822A", logo: "SRH" },
    "CSK": { color: "#FDB913", logo: "CSK" },
    "DC": { color: "#00008B", logo: "DC" },
    "GT": { color: "#1B2133", logo: "GT" },
    "KKR": { color: "#3A225D", logo: "KKR" },
    "LSG": { color: "#00BFFF", logo: "LSG" },
    "PBKS": { color: "#DD1F2D", logo: "PBKS" },
    "RR": { color: "#FF477E", logo: "RR" },
    "RCB": { color: "#2B2A29", logo: "RCB" },
};

// Component to display team logos
const TeamLogo = ({ team }) => {
    if (!team || !teamDetails[team]) return null;
    const { color, logo } = teamDetails[team];
    return (
        <div 
            className="w-10 h-10 rounded-full flex items-center justify-center text-white font-bold text-sm border-2"
            style={{ backgroundColor: color, borderColor: 'rgba(255, 255, 255, 0.5)' }}
        >
            {logo}
        </div>
    );
};

// New dynamic loading animation component
const CricketLoader = () => (
    <div className="flex flex-col items-center justify-center space-y-4">
        <div 
            className="w-16 h-16 bg-red-600 rounded-full cricket-ball-loader relative"
            style={{ 
                background: 'radial-gradient(circle at 50% 40%, #ff416c, #ff4b2b)',
            }}
        >
            {/* Stitching effect */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-1 h-12 bg-white/50 rounded-full"></div>
        </div>
        <p className="text-cyan-300 text-lg animate-pulse">Analyzing Match Data...</p>
    </div>
);


// --- Main Page Component ---

const MatchPredictorPage = () => {
    const [team1, setTeam1] = useState('');
    const [team2, setTeam2] = useState('');
    const [venue, setVenue] = useState('');
    const [tossWinner, setTossWinner] = useState('');
    const [tossDecision, setTossDecision] = useState('');
    const [targetScore, setTargetScore] = useState('');
    const [prediction, setPrediction] = useState('');
    const [isLoading, setIsLoading] = useState(false);

    const iplTeams = ["MI", "SRH", "CSK", "DC", "GT", "KKR", "LSG", "PBKS", "RR", "RCB"];
    const iplVenues = [
        "M. Chinnaswamy Stadium (Bengaluru)", "MA Chidambaram Stadium (Chennai)",
        "Arun Jaitley Stadium (Delhi)", "Rajiv Gandhi International Stadium (Hyderabad)",
        "Eden Gardens (Kolkata)", "BRSABV Ekana Cricket Stadium (Lucknow)",
        "Inderjit Singh Bindra Stadium (Mohali)", "Wankhede Stadium (Mumbai)",
        "Narendra Modi Stadium (Ahmedabad)", "Sawai Mansingh Stadium (Jaipur)"
    ];

    const handleSubmit = (e) => {
        e.preventDefault();
        setIsLoading(true);
        setPrediction('');

        setTimeout(() => {
            const mockWinner = Math.random() > 0.5 ? team1 : team2;
            const mockProbability = Math.floor(Math.random() * (75 - 55 + 1)) + 55;
            setPrediction({ winner: mockWinner, probability: mockProbability });
            setIsLoading(false);
        }, 2500);
    };

    return (
        <main className="relative z-10 container mx-auto px-6 pt-32 pb-16">
            <section className="max-w-3xl mx-auto">
                <h1 className="text-4xl font-bold text-center mb-2 bg-gradient-to-r from-cyan-400 to-purple-500 text-transparent bg-clip-text">
                    Match Outcome Predictor
                </h1>
                <p className="text-gray-400 text-center mb-10">
                    Fill in the details below to get an AI-powered match prediction.
                </p>

                <form className="space-y-6" onSubmit={handleSubmit}>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
                        <div className="flex items-center gap-4">
                            <TeamLogo team={team1} />
                            <div className="flex-grow">
                                <label className="block text-cyan-300 mb-2 text-sm">Team 1</label>
                                <select required value={team1} onChange={(e) => setTeam1(e.target.value)} className="w-full p-3 bg-slate-800/70 border border-cyan-700 rounded-lg text-white focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 transition">
                                    <option value="">Select Team</option>
                                    {iplTeams.filter(t => t !== team2).map(team => <option key={team} value={team}>{team}</option>)}
                                </select>
                            </div>
                        </div>
                        <div className="flex items-center gap-4">
                           <TeamLogo team={team2} />
                            <div className="flex-grow">
                                <label className="block text-cyan-300 mb-2 text-sm">Team 2</label>
                                <select required value={team2} onChange={(e) => setTeam2(e.target.value)} className="w-full p-3 bg-slate-800/70 border border-cyan-700 rounded-lg text-white focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 transition">
                                    <option value="">Select Team</option>
                                    {iplTeams.filter(t => t !== team1).map(team => <option key={team} value={team}>{team}</option>)}
                                </select>
                            </div>
                        </div>
                    </div>

                    {/* Other form fields remain the same */}
                    <div>
                        <label className="block text-cyan-300 mb-2">Venue</label>
                        <select required value={venue} onChange={(e) => setVenue(e.target.value)} className="w-full p-3 bg-slate-800/70 border border-cyan-700 rounded-lg text-white focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 transition">
                            <option value="">Select Venue</option>
                            {iplVenues.map(venue => <option key={venue} value={venue}>{venue}</option>)}
                        </select>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                            <label className="block text-cyan-300 mb-2">Toss Winner</label>
                            <select required value={tossWinner} onChange={(e) => setTossWinner(e.target.value)} disabled={!team1 || !team2} className="w-full p-3 bg-slate-800/70 border border-cyan-700 rounded-lg text-white focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 transition disabled:opacity-50">
                                <option value="">Select Toss Winner</option>
                                {[team1, team2].filter(Boolean).map(team => <option key={team} value={team}>{team}</option>)}
                            </select>
                        </div>
                        <div>
                            <label className="block text-cyan-300 mb-2">Toss Decision</label>
                            <select required value={tossDecision} onChange={(e) => setTossDecision(e.target.value)} className="w-full p-3 bg-slate-800/70 border border-cyan-700 rounded-lg text-white focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 transition">
                                <option value="">Select Decision</option>
                                <option value="bat">Bat</option>
                                <option value="field">Field</option>
                            </select>
                        </div>
                    </div>
                    <div>
                        <label className="block text-cyan-300 mb-2">Target Score (If applicable)</label>
                        <input type="number" placeholder="e.g., 185" value={targetScore} onChange={(e) => setTargetScore(e.target.value)} className="w-full p-3 bg-slate-800/70 border border-cyan-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 transition" />
                    </div>
                    
                    <div className="text-center pt-4">
                        <button type="submit" disabled={isLoading} className="w-full bg-gradient-to-r from-cyan-400 to-purple-500 text-white font-bold py-3 px-8 rounded-full hover:bg-gradient-to-r hover:from-purple-600 hover:to-pink-600 transition-all duration-300 shadow-lg shadow-cyan-500/50 transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed">
                            Predict Winner
                        </button>
                    </div>
                </form>

                {/* Loading State */}
                {isLoading && (
                    <div className="mt-12 flex justify-center">
                        <CricketLoader />
                    </div>
                )}

                {/* Prediction Result */}
                {prediction && (
                    <div className="mt-12 text-center animate-fade-in-scale">
                        <h2 className="text-2xl font-bold text-cyan-300 mb-4">Prediction Result</h2>
                        <div className="p-6 bg-slate-900/50 rounded-2xl border border-cyan-500/20 shadow-2xl shadow-cyan-500/20 flex flex-col items-center gap-4">
                            <TeamLogo team={prediction.winner} />
                            <p className="text-4xl font-mono tracking-widest text-white">
                                {prediction.winner} - {prediction.probability}%
                            </p>
                        </div>
                    </div>
                )}
            </section>
        </main>
    );
};

export default MatchPredictorPage;