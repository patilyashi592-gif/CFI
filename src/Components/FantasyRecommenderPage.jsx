import React, { useState } from 'react';

// --- Mock Data & Helper Components ---

const teamDetails = {
    "MI": { color: "#006CB7" }, "SRH": { color: "#FF822A" }, "CSK": { color: "#FDB913" },
    "DC": { color: "#00008B" }, "GT": { color: "#1B2133" }, "KKR": { color: "#3A225D" },
    "LSG": { color: "#00BFFF" }, "PBKS": { color: "#DD1F2D" }, "RR": { color: "#FF477E" },
    "RCB": { color: "#2B2A29" },
};

const mockPlayers = [
    { name: "Virat Kohli", role: "BAT", team: "RCB", points: 110.5 },
    { name: "Jasprit Bumrah", role: "BOWL", team: "MI", points: 105.2 },
    { name: "Rohit Sharma", role: "BAT", team: "MI", points: 98.7 },
    { name: "Ravindra Jadeja", role: "AR", team: "CSK", points: 95.1 },
    { name: "Sunil Narine", role: "AR", team: "KKR", points: 92.8 },
    { name: "MS Dhoni", role: "WK", team: "CSK", points: 88.4 },
    { name: "Pat Cummins", role: "BOWL", team: "SRH", points: 85.0 },
    { name: "KL Rahul", role: "WK", team: "DC", points: 82.3 },
    { name: "Suryakumar Yadav", role: "BAT", team: "MI", points: 79.9 },
    { name: "Rashid Khan", role: "BOWL", team: "GT", points: 77.6 },
    { name: "Shubman Gill", role: "BAT", team: "GT", points: 75.1 },
];

const PlayerRow = ({ player, isCaptain, isViceCaptain }) => {
    const teamColor = teamDetails[player.team]?.color || '#4A5568';
    return (
        <div className="flex items-center justify-between p-3 bg-slate-800/50 rounded-lg mb-2 border-l-4" style={{ borderColor: teamColor }}>
            <div>
                <p className="font-bold text-white">{player.name}</p>
                <p className="text-xs text-gray-400">{player.role}</p>
            </div>
            <div className="text-right">
                <p className="font-mono text-lg text-cyan-300">{player.points.toFixed(1)}</p>
                {isCaptain && <span className="text-xs font-bold text-pink-400">CAPTAIN</span>}
                {isViceCaptain && <span className="text-xs font-bold text-purple-400">VICE-CAPTAIN</span>}
            </div>
        </div>
    );
};


// --- Main Page Component ---

const FantasyRecommenderPage = () => {
    const [team1, setTeam1] = useState('');
    const [team2, setTeam2] = useState('');
    const [venue, setVenue] = useState('');
    const [recommendedTeam, setRecommendedTeam] = useState(null);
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
        setRecommendedTeam(null);

        setTimeout(() => {
            // In a real app, this result would come from your XGBoost model
            const shuffledPlayers = [...mockPlayers].sort(() => 0.5 - Math.random());
            setRecommendedTeam(shuffledPlayers.slice(0, 11));
            setIsLoading(false);
        }, 2500);
    };

    return (
        <main className="relative z-10 container mx-auto px-6 pt-32 pb-16">
            <section className="max-w-3xl mx-auto">
                <h1 className="text-4xl font-bold text-center mb-2 bg-gradient-to-r from-cyan-400 to-purple-500 text-transparent bg-clip-text">
                    Fantasy Team Recommender
                </h1>
                <p className="text-gray-400 text-center mb-10">
                    Select the teams and venue to get an AI-powered fantasy XI.
                </p>

                <form className="space-y-6 bg-slate-900/30 p-8 rounded-2xl border border-cyan-500/10" onSubmit={handleSubmit}>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                            <label className="block text-cyan-300 mb-2">Team 1</label>
                            <select required value={team1} onChange={(e) => setTeam1(e.target.value)} className="w-full p-3 bg-slate-800/70 border border-cyan-700 rounded-lg text-white focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 transition">
                                <option value="">Select Team</option>
                                {iplTeams.filter(t => t !== team2).map(team => <option key={team} value={team}>{team}</option>)}
                            </select>
                        </div>
                        <div>
                            <label className="block text-cyan-300 mb-2">Team 2</label>
                            <select required value={team2} onChange={(e) => setTeam2(e.target.value)} className="w-full p-3 bg-slate-800/70 border border-cyan-700 rounded-lg text-white focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 transition">
                                <option value="">Select Team</option>
                                {iplTeams.filter(t => t !== team1).map(team => <option key={team} value={team}>{team}</option>)}
                            </select>
                        </div>
                    </div>
                    <div>
                        <label className="block text-cyan-300 mb-2">Venue</label>
                        <select required value={venue} onChange={(e) => setVenue(e.target.value)} className="w-full p-3 bg-slate-800/70 border border-cyan-700 rounded-lg text-white focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 transition">
                            <option value="">Select Venue</option>
                            {iplVenues.map(venue => <option key={venue} value={venue}>{venue}</option>)}
                        </select>
                    </div>
                    <div className="text-center pt-4">
                        <button type="submit" disabled={isLoading} className="w-full bg-gradient-to-r from-cyan-400 to-purple-500 text-white font-bold py-3 px-8 rounded-full hover:bg-gradient-to-r hover:from-purple-600 hover:to-pink-600 transition-all duration-300 shadow-lg shadow-cyan-500/50 transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed">
                            {isLoading ? 'Building Your Team...' : 'Get Recommendation'}
                        </button>
                    </div>
                </form>

                {isLoading && (
                    <div className="mt-12 text-center text-cyan-300 animate-pulse">
                        <p>Analyzing player stats and form...</p>
                    </div>
                )}

                {recommendedTeam && (
                    <div className="mt-12">
                        <h2 className="text-2xl font-bold text-center text-cyan-300 mb-4">🏆 Your Recommended Fantasy XI 🏆</h2>
                        <div className="p-4 bg-slate-900/50 rounded-2xl border border-cyan-500/20">
                            {recommendedTeam.map((player, index) => (
                                <PlayerRow 
                                    key={player.name} 
                                    player={player} 
                                    isCaptain={index === 0}
                                    isViceCaptain={index === 1}
                                />
                            ))}
                        </div>
                    </div>
                )}
            </section>
        </main>
    );
};

export default FantasyRecommenderPage;