import React from 'react';
import { StructuredInsight } from '../types';

const PriorityBadge: React.FC<{ priority: 'High' | 'Medium' | 'Low' }> = ({ priority }) => {
    const priorityClasses = {
        High: 'bg-red-100 text-red-800',
        Medium: 'bg-yellow-100 text-yellow-800',
        Low: 'bg-green-100 text-green-800',
    };
    return (
        <span className={`px-2 py-1 text-xs font-medium rounded-full ${priorityClasses[priority]}`}>
            {priority}
        </span>
    );
}

const InsightSection: React.FC<{ title: string, children: React.ReactNode }> = ({ title, children }) => (
    <div>
        <h4 className="text-md font-semibold text-gray-800 mb-2">{title}</h4>
        <div className="text-sm text-gray-600 space-y-2">
            {children}
        </div>
    </div>
);

const InsightCard: React.FC<{ insight: StructuredInsight | null, error: string | null }> = ({ insight, error }) => {

    const renderContent = () => {
        if (error) {
            return (
                <div className="text-red-600 bg-red-50 p-4 rounded-md">
                    <p><strong className="font-semibold">Error generating insights:</strong></p>
                    <p className="text-sm">{error}</p>
                </div>
            );
        }

        if (!insight) {
            return (
                <div className="flex items-center space-x-3 text-gray-500">
                    <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-blue-600"></div>
                    <span>Generating predictive insights from data summary...</span>
                </div>
            );
        }

        return (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6">
                <div className="space-y-6">
                    <InsightSection title="Overall Security Posture">
                        <p>{insight.overallPosture}</p>
                    </InsightSection>
                    <InsightSection title="Emerging Patterns">
                        <p>{insight.emergingPatterns}</p>
                    </InsightSection>
                    <InsightSection title="Risk Assessment">
                        <p>{insight.riskAssessment}</p>
                    </InsightSection>
                </div>
                 <div className="space-y-6">
                    <InsightSection title="Top Predictive Threats">
                        <ul className="list-disc pl-5 space-y-2">
                            {insight.topPredictiveThreats.map((item, index) => (
                                <li key={index}>
                                    <strong className="font-semibold text-gray-700">{item.threat}:</strong> {item.reason}
                                </li>
                            ))}
                        </ul>
                    </InsightSection>
                    <InsightSection title="Actionable Recommendations">
                         <ul className="space-y-3">
                            {insight.actionableRecommendations.map((item, index) => (
                                <li key={index} className="flex items-start">
                                    <PriorityBadge priority={item.priority} />
                                    <span className="ml-3 flex-1">{item.recommendation}</span>
                                </li>
                            ))}
                        </ul>
                    </InsightSection>
                </div>
            </div>
        );
    };

    return (
        <div className="bg-white p-6 rounded-lg shadow-md border border-gray-200">
            <div className="flex items-center mb-4">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-blue-500 mr-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                </svg>
                <h3 className="text-xl font-semibold text-gray-700">AI-Powered Predictive Insights</h3>
            </div>
            {renderContent()}
        </div>
    );
};

export default InsightCard;
