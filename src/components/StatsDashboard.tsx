import React from 'react';
import {
    PieChart, Pie, Cell, ResponsiveContainer,
    BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend
} from 'recharts';
import { Book } from '../types';

interface StatsDashboardProps {
    books: Book[];
}

const COLORS = ['#1a2e1a', '#2d402d', '#c5a059', '#377458', '#e8bd1b', '#8884d8', '#82ca9d', '#ffc658'];

const StatsDashboard: React.FC<StatsDashboardProps> = ({ books }) => {
    // Genre Breakdown
    const genreData = books.reduce((acc: Record<string, number>, book) => {
        acc[book.genre] = (acc[book.genre] || 0) + 1;
        return acc;
    }, {});

    const genreChartData = Object.entries(genreData).map(([name, value]) => ({ name, value }));

    // Reading Activity (Last 6 Months)
    const last6Months = Array.from({ length: 6 }).map((_, i) => {
        const d = new Date();
        d.setMonth(d.getMonth() - i);
        return d.toLocaleString('default', { month: 'short' });
    }).reverse();

    const activityData = last6Months.map(month => ({
        name: month,
        books: books.filter(b => {
            if (b.shelf !== 'Read' || !b.dateAdded) return false;
            const date = new Date(b.dateAdded);
            return date.toLocaleString('default', { month: 'short' }) === month;
        }).length
    }));

    return (
        <div className="charts-grid">
            <div className="chart-card">
                <h3>Books by Genre</h3>
                <div style={{ height: '300px', width: '100%' }}>
                    <ResponsiveContainer width="100%" height="100%">
                        <PieChart>
                            <Pie
                                data={genreChartData}
                                cx="50%"
                                cy="50%"
                                innerRadius={60}
                                outerRadius={80}
                                fill="#8884d8"
                                paddingAngle={5}
                                dataKey="value"
                                label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                            >
                                {genreChartData.map((entry, index) => (
                                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                ))}
                            </Pie>
                            <Tooltip />
                        </PieChart>
                    </ResponsiveContainer>
                </div>
            </div>

            <div className="chart-card">
                <h3>Reading Activity (Recently Added)</h3>
                <div style={{ height: '300px', width: '100%' }}>
                    <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={activityData}>
                            <CartesianGrid strokeDasharray="3 3" vertical={false} />
                            <XAxis dataKey="name" />
                            <YAxis allowDecimals={false} />
                            <Tooltip />
                            <Bar dataKey="books" fill="var(--color-success)" radius={[4, 4, 0, 0]} />
                        </BarChart>
                    </ResponsiveContainer>
                </div>
            </div>
        </div>
    );
};

export default StatsDashboard;
