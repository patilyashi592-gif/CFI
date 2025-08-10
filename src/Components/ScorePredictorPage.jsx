import React, { useState } from 'react';

const ScorePredictorPage = () => {
    const [battingTeam, setBattingTeam] = useState('');
    const [bowlingTeam, setBowlingTeam] = useState('');
    const [over, setOver] = useState('');
    const [ball, setBall] = useState('');
    const [runs, setRuns] = useState('');
    const [wickets, setWickets] = useState('');
    const [prediction, setPrediction] = useState(null);
    const [isLoading, setIsLoading] = useState(false);

    const iplTeams = ["MI", "SRH", "CSK", "DC", "GT", "KKR", "LSG", "PBKS", "RR", "RCB"];

    const handleSubmit = (e) => {
        e.preventDefault();
        setIsLoading(true);
        setPrediction(null);

        // Simulate an API call to your live score model
        setTimeout(() => {
            const baseScore = parseInt(runs, 10) || 0;
            const remainingOvers = 20 - (parseInt(over, 10) || 0);
            // A simple random logic for demonstration
            const projectedScore = baseScore + (remainingOvers * (Math.random() * 4 + 8)); 
            setPrediction(Math.round(projectedScore));
            setIsLoading(false);
        }, 2000);
    };

    return (
        <main className="relative z-10 container mx-auto px-6 pt-32 pb-16">
            <section className="max-w-3xl mx-auto">
                <h1 className="text-4xl font-bold text-center mb-2 bg-gradient-to-r from-cyan-400 to-purple-500 text-transparent bg-clip-text">
                    Live Score Predictor
                </h1>
                <p className="text-gray-400 text-center mb-10">
                    Enter the live match situation to forecast the final score.
                </p>

                <form className="space-y-6" onSubmit={handleSubmit}>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                            <label className="block text-cyan-300 mb-2">Batting Team</label>
                            <select required value={battingTeam} onChange={(e) => setBattingTeam(e.target.value)} className="w-full p-3 bg-slate-800/70 border border-cyan-700 rounded-lg text-white focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 transition">
                                <option value="">Select Team</option>
                                {iplTeams.filter(t => t !== bowlingTeam).map(team => <option key={team} value={team}>{team}</option>)}
                            </select>
                        </div>
                        <div>
                            <label className="block text-cyan-300 mb-2">Bowling Team</label>
                            <select required value={bowlingTeam} onChange={(e) => setBowlingTeam(e.target.value)} className="w-full p-3 bg-slate-800/70 border border-cyan-700 rounded-lg text-white focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 transition">
                                <option value="">Select Team</option>
                                {iplTeams.filter(t => t !== battingTeam).map(team => <option key={team} value={team}>{team}</option>)}
                            </select>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                         <div>
                            <label className="block text-cyan-300 mb-2">Current Over (0-19)</label>
                            <input type="number" min="0" max="19" required value={over} onChange={(e) => setOver(e.target.value)} placeholder="e.g., 15" className="w-full p-3 bg-slate-800/70 border border-cyan-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 transition" />
                        </div>
                         <div>
                            <label className="block text-cyan-300 mb-2">Current Ball (1-6)</label>
                            <input type="number" min="1" max="6" required value={ball} onChange={(e) => setBall(e.target.value)} placeholder="e.g., 3" className="w-full p-3 bg-slate-800/70 border border-cyan-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 transition" />
                        </div>
                    </div>

                     <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                         <div>
                            <label className="block text-cyan-300 mb-2">Runs So Far</label>
                            <input type="number" min="0" required value={runs} onChange={(e) => setRuns(e.target.value)} placeholder="e.g., 120" className="w-full p-3 bg-slate-800/70 border border-cyan-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 transition" />
                        </div>
                         <div>
                            <label className="block text-cyan-300 mb-2">Wickets Fallen</label>
                            <input type="number" min="0" max="10" required value={wickets} onChange={(e) => setWickets(e.target.value)} placeholder="e.g., 4" className="w-full p-3 bg-slate-800/70 border border-cyan-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 transition" />
                        </div>
                    </div>

                    <div className="text-center pt-4">
                        <button type="submit" disabled={isLoading} className="w-full bg-gradient-to-r from-cyan-400 to-purple-500 text-white font-bold py-3 px-8 rounded-full hover:bg-gradient-to-r hover:from-purple-600 hover:to-pink-600 transition-all duration-300 shadow-lg shadow-cyan-500/50 transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed">
                            {isLoading ? 'Calculating...' : 'Predict Final Score'}
                        </button>
                    </div>
                </form>

                {isLoading && (
                    <div className="mt-12 text-center text-cyan-300 animate-pulse">
                        <p>Simulating remaining overs...</p>
                    </div>
                )}

                {prediction !== null && (
                    <div className="mt-12 text-center">
                        <h2 className="text-2xl font-bold text-cyan-300 mb-4">Predicted Final Score</h2>
                        <div className="p-8 bg-slate-900/50 rounded-2xl border border-cyan-500/20 shadow-2xl shadow-cyan-500/20">
                            <p className="text-5xl font-mono tracking-widest text-white">
                                ~ {prediction}
                            </p>
                        </div>
                    </div>
                )}
            </section>
        </main>
    );
};

export default ScorePredictorPage;