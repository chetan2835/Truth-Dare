import React, { useState } from 'react';
import { questions } from '../data/questions';
import canvasConfetti from 'canvas-confetti';
import { ArrowLeft, RefreshCw, Settings, Check } from 'lucide-react';

export default function Game({ players, mode, onEnd }) {
    const [turn, setTurn] = useState(0);
    const [currentCard, setCurrentCard] = useState(null);

    const currentPlayer = players[turn];

    const pickCard = (type) => {
        const list = questions[mode][type];
        const randomQ = list[Math.floor(Math.random() * list.length)];
        setCurrentCard({ type, text: randomQ });

        if (type === 'Dare') {
            canvasConfetti({ particleCount: 100, spread: 70, origin: { y: 0.6 } });
        }
    };

    const nextTurn = () => {
        setCurrentCard(null);
        setTurn((prev) => (prev + 1) % players.length);
    };

    return (
        <div className="flex flex-col h-full w-full max-w-md animate-slide-up relative">
            <div className="flex justify-between items-center p-4">
                <button onClick={onEnd} className="p-2 glass rounded-full cursor-pointer hover:bg-white/10 transition-all"><ArrowLeft size={20} /></button>
                <div className="glass px-4 py-1 rounded-full text-sm font-bold uppercase tracking-widest opacity-80 flex items-center gap-2">
                    <span className={mode === 'Veg' ? 'text-green-400' : 'text-red-400'}>{mode}</span> Mode
                </div>
                <div className="p-2 rounded-full opacity-0"><Settings size={20} /></div>
            </div>

            <div className="flex-1 flex flex-col items-center justify-center p-6 gap-8 text-center w-full">
                {!currentCard ? (
                    <>
                        <div className="flex flex-col gap-2 animate-slide-up">
                            <span className="text-xl opacity-70">It's your turn</span>
                            <h2 className="title" style={{ fontSize: '3rem', lineHeight: '1.2' }}>{currentPlayer}</h2>
                        </div>

                        <div className="flex flex-col w-full gap-4 mt-4 animate-slide-up" style={{ animationDelay: '0.1s' }}>
                            <button
                                onClick={() => pickCard('Truth')}
                                className="glass p-8 flex flex-col items-center gap-4 hover:bg-white/10 transition-all cursor-pointer border-2 border-transparent"
                                style={{ background: 'linear-gradient(135deg, rgba(233, 229, 240, 0.4), rgba(229, 225, 235, 0.1))' }}
                            >
                                <span className="text-5xl">🤔</span>
                                <span className="text-2xl font-bold uppercase tracking-widest text-purple-300">Truth</span>
                            </button>

                            <button
                                onClick={() => pickCard('Dare')}
                                className="glass p-8 flex flex-col items-center gap-4 hover:bg-white/10 transition-all cursor-pointer border-2 border-transparent"
                                style={{ background: 'linear-gradient(135deg, rgba(223, 229, 240, 0.4), rgba(229, 225, 235, 0.1))' }}
                            >
                                <span className="text-5xl">🔥</span>
                                <span className="text-2xl font-bold uppercase tracking-widest text-pink-300">Dare</span>
                            </button>
                        </div>
                    </>
                ) : (
                    <div className="glass w-full p-8 flex flex-col gap-6 animate-pop relative overflow-hidden">

                        <div className="uppercase tracking-widest font-bold opacity-50 mt-2 text-sm">
                            {currentCard.type}
                        </div>

                        <h3 className="text-3xl font-bold leading-relaxed">
                            "{currentCard.text}"
                        </h3>

                        <div className="mt-8 flex flex-col gap-3">
                            <button onClick={nextTurn} className="btn flex items-center justify-center gap-2 shadow-xl">
                                <Check size={20} /> Complete
                            </button>

                        </div>
                        <div className="mt-8 flex flex-col gap-3">

                            <button onClick={() => pickCard(currentCard.type)} className="btn flex items-center justify-center gap-2 margin-10px shadow-xl "  >
                                <RefreshCw size={16} /> Change Question
                            </button>

                        </div>
                        <div className="mt-8 flex flex-col gap-3">

                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}
