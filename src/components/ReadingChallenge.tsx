import React from 'react';
import { Target, TrendingUp, AlertTriangle } from 'lucide-react';
import { Book } from '../types';

interface ReadingChallengeProps {
    books: Book[];
}

const ReadingChallenge: React.FC<ReadingChallengeProps> = ({ books }) => {
    // For simplicity, let's assume a goal of 50 books for 2026
    const goal = 50;
    const year = 2026;
    const readBooks = books.filter(b => b.shelf === 'Read' && b.dateAdded.startsWith(year.toString())).length;
    const percentage = Math.min(Math.round((readBooks / goal) * 100), 100);

    // Calculate if ahead/behind schedule
    const today = new Date();
    const startOfYear = new Date(today.getFullYear(), 0, 1);
    const endOfYear = new Date(today.getFullYear(), 11, 31);
    const totalDays = (endOfYear.getTime() - startOfYear.getTime()) / (1000 * 60 * 60 * 24);
    const daysPassed = (today.getTime() - startOfYear.getTime()) / (1000 * 60 * 60 * 24);

    const expectedRead = Math.round((goal / totalDays) * daysPassed);
    const diff = readBooks - expectedRead;

    return (
        <div className="challenge-section">
            <div className="challenge-header">
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <Target size={24} color="var(--color-accent)" />
                    <h3>{year} Reading Challenge</h3>
                </div>
                <div className="challenge-badge">
                    {diff >= 0 ? (
                        <span style={{ color: 'var(--color-success)', fontWeight: 600 }}>
                            <TrendingUp size={16} inline /> {diff === 0 ? 'On track!' : `${diff} books ahead`}
                        </span>
                    ) : (
                        <span style={{ color: '#e53e3e', fontWeight: 600 }}>
                            <AlertTriangle size={16} inline /> {Math.abs(diff)} books behind
                        </span>
                    )}
                </div>
            </div>

            <div className="progress-bar-container">
                <div className="progress-bar-fill" style={{ width: `${percentage}%` }}></div>
            </div>

            <div className="challenge-stats">
                <span>{readBooks} of {goal} books read ({percentage}%)</span>
                <span>{goal - readBooks} more to go!</span>
            </div>
        </div>
    );
};

export default ReadingChallenge;
