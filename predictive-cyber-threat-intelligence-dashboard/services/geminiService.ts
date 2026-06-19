import { GoogleGenAI, Type } from "@google/genai";
import { ThreatData, StructuredInsight } from '../types';

const generateDataSummary = (data: ThreatData[]): string => {
    const summary = {
        totalEvents: data.length,
        threatTypes: [...new Set(data.map(d => d.threat_type))],
        severityDistribution: data.reduce((acc, d) => {
            acc[d.severity] = (acc[d.severity] || 0) + 1;
            return acc;
        }, {} as Record<number, number>),
        statusDistribution: data.reduce((acc, d) => {
            acc[d.status] = (acc[d.status] || 0) + 1;
            return acc;
        }, {} as Record<string, number>),
        timeRange: {
            start: data.length > 0 ? data[0].timestamp : 'N/A',
            end: data.length > 0 ? data[data.length - 1].timestamp : 'N/A',
        }
    };
    return JSON.stringify(summary, null, 2);
}

export const generateInsights = async (data: ThreatData[]): Promise<StructuredInsight> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

  const dataSummary = generateDataSummary(data.slice(0, 100)); // Use a sample for efficiency

  const prompt = `
    You are a world-class senior cybersecurity analyst specializing in predictive threat intelligence.
    Analyze the following summary of cyber threat event data and provide a structured JSON response.

    Data Summary:
    ${dataSummary}

    Based on this data, provide predictive insights and actionable recommendations. Fill out the JSON object according to the provided schema.
    - For topPredictiveThreats, identify the most likely future threats and briefly explain why.
    - For emergingPatterns, identify subtle trends suggesting new attack vectors.
    - For riskAssessment, identify which systems seem most at risk.
    - For actionableRecommendations, provide a prioritized list of concrete steps.
    - For overallPosture, give a brief assessment of the security posture.
    `;
  
  const responseSchema = {
    type: Type.OBJECT,
    properties: {
      topPredictiveThreats: {
        type: Type.ARRAY,
        description: 'The most likely future threats based on current patterns.',
        items: {
          type: Type.OBJECT,
          properties: {
            threat: { type: Type.STRING, description: 'The name of the predicted threat.' },
            reason: { type: Type.STRING, description: 'A brief explanation for the prediction.' },
          },
          required: ['threat', 'reason'],
        },
      },
      emergingPatterns: {
        type: Type.STRING,
        description: 'Subtle patterns or anomalies suggesting a new or evolving attack vector.',
      },
      riskAssessment: {
        type: Type.STRING,
        description: 'Which systems or IP ranges appear to be most at risk.',
      },
      actionableRecommendations: {
        type: Type.ARRAY,
        description: 'A prioritized list of concrete steps to mitigate predicted threats.',
        items: {
          type: Type.OBJECT,
          properties: {
            priority: { type: Type.STRING, enum: ['High', 'Medium', 'Low'] },
            recommendation: { type: Type.STRING, description: 'The specific recommendation.' },
          },
          required: ['priority', 'recommendation'],
        },
      },
      overallPosture: {
        type: Type.STRING,
        description: 'A brief assessment of the overall security posture from this data.',
      },
    },
    required: ['topPredictiveThreats', 'emergingPatterns', 'riskAssessment', 'actionableRecommendations', 'overallPosture'],
  };

  try {
    const response = await ai.models.generateContent({
        model: 'gemini-2.5-pro',
        contents: prompt,
        config: {
          responseMimeType: "application/json",
          responseSchema: responseSchema,
        },
    });
    return JSON.parse(response.text) as StructuredInsight;
  } catch (error) {
    console.error("Error calling Gemini API:", error);
    throw new Error("Failed to generate AI insights. The API call may have failed or returned an invalid format.");
  }
};
