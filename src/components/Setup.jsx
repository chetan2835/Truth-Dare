import React, { useState } from 'react';
import { Plus, Trash2, User, Flame, Leaf } from 'lucide-react';

export default function Setup({ onStart }) {
    const [players, setPlayers] = useState(['Player 1', 'Player 2']);
    const [mode, setMode] = useState('Veg');

    const addPlayer = () => {
        setPlayers([...players, `Player ${players.length + 1}`]);
    };

    const removePlayer = (index) => {
        if (players.length > 2) {
            setPlayers(players.filter((_, i) => i !== index));
        }
    };

    const updatePlayer = (index, name) => {
        const newPlayers = [...players];
        newPlayers[index] = name;
        setPlayers(newPlayers);
    };

    return (
        <div className="flex flex-col gap-6 p-6 max-w-md w-full animate-slide-up">
            <div className="text-center">
                <h1 className="title">Truth<br />or Dare</h1>
                <p className="subtitle">Modern Edition</p>
            </div>

            <div className="glass p-6 flex flex-col gap-4">
                <h3 className="text-xl font-bold flex items-center gap-2">
                    <User size={20} /> Players
                </h3>
                <div className="flex flex-col gap-2" style={{ maxHeight: '200px', overflowY: 'auto' }}>
                    {players.map((player, index) => (
                        <div key={index} className="flex gap-2">
                            <input
                                className="input"
                                value={player}
                                onChange={(e) => updatePlayer(index, e.target.value)}
                                placeholder="Player Name"
                            />
                            {players.length > 2 && (
                                <button
                                    onClick={() => removePlayer(index)}
                                    className="btn-secondary p-4 rounded-xl cursor-pointer"
                                    style={{ color: '#f87171', border: '1px solid rgba(248, 113, 113, 0.3)' }}
                                >
                                    <Trash2 size={18} />
                                </button>
                            )}
                        </div>
                    ))}
                </div>
                <button onClick={addPlayer} className="btn-secondary w-full py-4 rounded-xl flex items-center justify-center gap-2 cursor-pointer font-bold">
                    <Plus size={18} /> Add Player
                </button>
            </div>

            <div className="glass p-6 flex flex-col gap-4">
                <h3 className="text-xl font-bold">Select Mode</h3>
                <div className="flex gap-2">
                    <button
                        onClick={() => setMode('Veg')}
                        className={`flex-1 py-4 rounded-xl flex flex-col items-center gap-2 cursor-pointer transition-all`}
                        style={{
                            border: mode === 'Veg' ? '2px solid #10b981' : '2px solid transparent',
                            background: mode === 'Veg' ? 'rgba(16, 185, 129, 0.1)' : 'rgba(255, 255, 255, 0.05)',
                            color: mode === 'Veg' ? '#10b981' : 'inherit'
                        }}
                    >
                        <Leaf size={24} />
                        <span className="font-bold">Veg</span>
                    </button>
                    <button
                        onClick={() => setMode('Spicy')}
                        className={`flex-1 py-4 rounded-xl flex flex-col items-center gap-2 cursor-pointer transition-all`}
                        style={{
                            border: mode === 'Spicy' ? '2px solid #f43f5e' : '2px solid transparent',
                            background: mode === 'Spicy' ? 'rgba(244, 63, 94, 0.1)' : 'rgba(255, 255, 255, 0.05)',
                            color: mode === 'Spicy' ? '#f43f5e' : 'inherit'
                        }}
                    >
                        <Flame size={24} />
                        <span className="font-bold">Spicy</span>
                    </button>
                </div>
            </div>

            <button onClick={() => onStart(players, mode)} className="btn text-xl shadow-lg pulse">
                Start Game
            </button>
        </div>
    );
}
