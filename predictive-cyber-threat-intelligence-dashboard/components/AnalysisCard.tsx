import React, { useMemo } from 'react';
import { ThreatData } from '../types';

interface AnalysisCardProps {
  data: ThreatData[];
}

const countOccurrences = (arr: string[]) => {
    return arr.reduce((acc, curr) => {
        acc[curr] = (acc[curr] || 0) + 1;
        return acc;
    }, {} as Record<string, number>);
};

const findTopEntry = (counts: Record<string, number>): [string, number] => {
    return Object.entries(counts).reduce((top, entry) => (entry[1] > top[1] ? entry : top), ["N/A", 0]);
};

const AnalysisCard: React.FC<AnalysisCardProps> = ({ data }) => {
  const analysis = useMemo(() => {
    if (!data || data.length === 0) {
      return null;
    }
    
    // 1. Top Attacker IP
    const sourceIPs = data.map(d => d.source_ip);
    const sourceIPCounts = countOccurrences(sourceIPs);
    const [topAttackerIP, topAttackerCount] = findTopEntry(sourceIPCounts);

    // 2. Most Targeted IP
    const destIPs = data.map(d => d.destination_ip);
    const destIPCounts = countOccurrences(destIPs);
    const [mostTargetedIP, mostTargetedCount] = findTopEntry(destIPCounts);
    
    // 3. Highest Risk Threat Type (by avg severity)
    const severityByType = data.reduce((acc, d) => {
        if (!acc[d.threat_type]) {
            acc[d.threat_type] = { totalSeverity: 0, count: 0 };
        }
        acc[d.threat_type].totalSeverity += d.severity;
        acc[d.threat_type].count += 1;
        return acc;
    }, {} as Record<string, { totalSeverity: number, count: number }>);
    
    const avgSeverityByType = Object.entries(severityByType).map(([type, { totalSeverity, count }]) => ({
        type,
        avgSeverity: totalSeverity / count
    }));
    
    const highestRiskThreat = avgSeverityByType.reduce((max, current) => 
        (current.avgSeverity > max.avgSeverity ? current : max), { type: 'N/A', avgSeverity: 0 });

    // 4. Actionable Recommendation
    let recommendation = "Monitor systems closely and ensure all security patches are up to date.";
    if (topAttackerCount > data.length * 0.3 && topAttackerIP !== 'N/A') { // If one IP is > 30% of events
        recommendation = `The IP address ${topAttackerIP} is a significant source of threats. Recommend immediate investigation and consider blocking at the firewall.`;
    } else if (mostTargetedCount > data.length * 0.3 && mostTargetedIP !== 'N/A') {
        recommendation = `The IP address ${mostTargetedIP} is a primary target. Recommend hardening security controls and monitoring logs for this system.`;
    }

    return {
        topAttackerIP,
        topAttackerCount,
        mostTargetedIP,
        mostTargetedCount,
        highestRiskThreat,
        recommendation,
        totalEvents: data.length,
    };
  }, [data]);

  if (!analysis) return null;

  return (
    <div className="bg-white p-6 rounded-lg shadow-md border border-gray-200">
      <div className="flex items-center mb-4">
         <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-blue-500 mr-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" />
        </svg>
        <h3 className="text-xl font-semibold text-gray-700">Automated Threat Analysis</h3>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 text-sm text-gray-600">
        <div className="bg-gray-50 p-4 rounded-lg">
            <p className="font-semibold text-gray-800">Top Attacker IP</p>
            <p className="text-lg font-mono text-red-600">{analysis.topAttackerIP}</p>
            <p>{analysis.topAttackerCount} events ({((analysis.topAttackerCount / analysis.totalEvents) * 100).toFixed(1)}%)</p>
        </div>
         <div className="bg-gray-50 p-4 rounded-lg">
            <p className="font-semibold text-gray-800">Most Targeted IP</p>
            <p className="text-lg font-mono text-blue-600">{analysis.mostTargetedIP}</p>
            <p>{analysis.mostTargetedCount} events ({((analysis.mostTargetedCount / analysis.totalEvents) * 100).toFixed(1)}%)</p>
        </div>
        <div className="bg-gray-50 p-4 rounded-lg">
            <p className="font-semibold text-gray-800">Highest Risk Threat</p>
            <p className="text-lg font-bold text-yellow-600">{analysis.highestRiskThreat.type}</p>
            <p>Avg. Severity: {analysis.highestRiskThreat.avgSeverity.toFixed(1)}</p>
        </div>
      </div>
       <div className="mt-6 pt-4 border-t border-gray-200">
            <h4 className="font-semibold text-gray-800 mb-2">Primary Recommendation</h4>
            <p className="text-gray-700 bg-blue-50 border border-blue-200 p-4 rounded-lg leading-relaxed">{analysis.recommendation}</p>
       </div>
    </div>
  );
};

export default AnalysisCard;
