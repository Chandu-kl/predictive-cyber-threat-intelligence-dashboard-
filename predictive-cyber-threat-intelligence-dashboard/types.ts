export interface ThreatData {
  timestamp: string;
  threat_type: string;
  source_ip: string;
  destination_ip: string;
  severity: number;
  status: 'blocked' | 'detected' | 'quarantined' | 'allowed';
  protocol: string;
  port: number;
  payload_size: number;
}

export interface StructuredInsight {
  topPredictiveThreats: {
    threat: string;
    reason: string;
  }[];
  emergingPatterns: string;
  riskAssessment: string;
  actionableRecommendations: {
    priority: 'High' | 'Medium' | 'Low';
    recommendation: string;
  }[];
  overallPosture: string;
}
