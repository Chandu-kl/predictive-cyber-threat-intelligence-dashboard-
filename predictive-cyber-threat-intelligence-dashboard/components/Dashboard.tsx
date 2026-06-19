import React, { useMemo, useState, useEffect } from 'react';
import { ThreatData, StructuredInsight } from '../types';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line } from 'recharts';
import ChartCard from './ChartCard';
import AnalysisCard from './AnalysisCard';
import Loader from './Loader';
import InsightCard from './InsightCard';
import { generateInsights } from '../services/geminiService';

interface DashboardProps {
    data: ThreatData[] | null;
    isLoading: boolean;
    fileName: string;
    onReset: () => void;
}

const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884d8'];

const Dashboard: React.FC<DashboardProps> = ({ data, isLoading, fileName, onReset }) => {
    
    const [insight, setInsight] = useState<StructuredInsight | null>(null);
    const [insightError, setInsightError] = useState<string | null>(null);

    useEffect(() => {
        if (data && data.length > 0) {
            setInsight(null);
            setInsightError(null);
            const fetchInsights = async () => {
                try {
                    const content = await generateInsights(data);
                    setInsight(content);
                } catch (error) {
                    console.error("Failed to generate AI insights:", error);
                    const errorMessage = error instanceof Error ? error.message : "An unknown error occurred.";
                    setInsightError(errorMessage);
                }
            };
            fetchInsights();
        }
    }, [data]);

    const chartData = useMemo(() => {
        if (!data) return null;

        const threatsByType = data.reduce((acc, item) => {
            acc[item.threat_type] = (acc[item.threat_type] || 0) + 1;
            return acc;
        }, {} as Record<string, number>);

        const threatsByStatus = data.reduce((acc, item) => {
            acc[item.status] = (acc[item.status] || 0) + 1;
            return acc;
        }, {} as Record<string, number>);

        const threatsOverTime = data.reduce((acc, item) => {
             const date = new Date(item.timestamp).toLocaleDateString();
             acc[date] = (acc[date] || 0) + 1;
             return acc;
        }, {} as Record<string, number>);


        return {
            threatsByType: Object.entries(threatsByType).map(([name, value]) => ({ name, count: value })),
            threatsByStatus: Object.entries(threatsByStatus).map(([name, value]) => ({ name, value })),
            threatsOverTime: Object.entries(threatsOverTime).map(([name, count]) => ({name, count})).sort((a,b) => new Date(a.name).getTime() - new Date(b.name).getTime()),
        };
    }, [data]);

    if (isLoading) {
        return <Loader />;
    }

    if (!data) {
        return null;
    }

    return (
        <div className="mt-8">
            <div className="flex justify-between items-center mb-6">
                <h2 className="text-3xl font-bold text-gray-700">Dashboard</h2>
                <div className="flex items-center space-x-4">
                    <span className="text-sm text-gray-500 font-medium">File: {fileName}</span>
                    <button onClick={onReset} className="bg-blue-600 text-white font-semibold py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors duration-300 shadow">
                        Upload New File
                    </button>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* AI Insight Card */}
                <div className="lg:col-span-3">
                    <InsightCard insight={insight} error={insightError} />
                </div>
                
                {/* Analysis Card */}
                <div className="lg:col-span-3">
                    <AnalysisCard data={data} />
                </div>

                {/* Threats by Type Chart */}
                <ChartCard title="Threats by Type">
                    <ResponsiveContainer width="100%" height={300}>
                        <BarChart data={chartData?.threatsByType} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
                            <CartesianGrid strokeDasharray="3 3" />
                            <XAxis dataKey="name" />
                            <YAxis />
                            <Tooltip />
                            <Legend />
                            <Bar dataKey="count" fill="#3b82f6" />
                        </BarChart>
                    </ResponsiveContainer>
                </ChartCard>

                {/* Threat Status Distribution Chart */}
                <ChartCard title="Threat Status Distribution">
                    <ResponsiveContainer width="100%" height={300}>
                        <PieChart>
                            <Pie
                                data={chartData?.threatsByStatus}
                                cx="50%"
                                cy="50%"
                                labelLine={false}
                                outerRadius={80}
                                fill="#8884d8"
                                dataKey="value"
                                nameKey="name"
                                label={({ name, percent }) => `${name} ${(Number(percent || 0) * 100).toFixed(0)}%`}
                            >
                                {chartData?.threatsByStatus.map((entry, index) => (
                                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                ))}
                            </Pie>
                            <Tooltip />
                            <Legend />
                        </PieChart>
                    </ResponsiveContainer>
                </ChartCard>

                 {/* Threats Over Time Chart */}
                <ChartCard title="Threats Over Time">
                    <ResponsiveContainer width="100%" height={300}>
                        <LineChart data={chartData?.threatsOverTime} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
                            <CartesianGrid strokeDasharray="3 3" />
                            <XAxis dataKey="name" />
                            <YAxis />
                            <Tooltip />
                            <Legend />
                            <Line type="monotone" dataKey="count" stroke="#10b981" strokeWidth={2} />
                        </LineChart>
                    </ResponsiveContainer>
                </ChartCard>
            </div>
        </div>
    );
};

export default Dashboard;