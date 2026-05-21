import { GoogleGenAI, Type } from "@google/genai";

export class AgaahiOrchestrator {
  private ai: any;

  constructor(apiKey: string) {
    this.ai = new GoogleGenAI({ 
      apiKey,
      httpOptions: { headers: { 'User-Agent': 'aistudio-build' } }
    });
  }

  async runWorkflow(input: string, type: 'text' | 'url' | 'image') {
    const traces: any[] = [];
    
    // 1. Ingestion Agent
    const ingestion = await this.ingestionAgent(input, type);
    traces.push({ agent: 'Ingestion', result: ingestion });

    // 2. Verification Agent
    const verification = await this.verificationAgent(ingestion.claim);
    traces.push({ agent: 'Verification', result: verification });

    // 3. Trust Score Agent
    const trustScore = await this.trustScoreAgent(verification);
    traces.push({ agent: 'Trust Score', result: trustScore });

    // 4. Impact Agent
    const impact = await this.impactAnalysisAgent(ingestion.claim, verification);
    traces.push({ agent: 'Impact Analysis', result: impact });

    // 5. Action Agent
    const actions = await this.actionGenerationAgent(impact, trustScore);
    traces.push({ agent: 'Action Generation', result: actions });

    // 6. Simulation Agent
    const simulation = await this.simulationAgent(actions);
    traces.push({ agent: 'Simulation', result: simulation });

    return {
      claim: ingestion.claim,
      trustScore: trustScore.score,
      summary: trustScore.explanation,
      impact: impact.summary,
      actions: actions.recommendations,
      simulation: simulation.outcome,
      traces
    };
  }

  private async ingestionAgent(input: string, type: string) {
    try {
      const response = await this.ai.models.generateContent({
        model: "gemini-3-flash-preview",
        config: { responseMimeType: "application/json" },
        contents: `You are the Agaahi Ingestion Agent. Extract the core verifiable claim and key entities from this ${type} input. Return JSON with 'claim' (string) and 'entities' (array). Input: ${input}`
      });
      return JSON.parse(response.text || '{"claim": "Unknown", "entities": []}');
    } catch (e) {
      console.error("Ingestion agent error:", e);
      return { claim: input.substring(0, 500), entities: [] };
    }
  }

  private async verificationAgent(claim: string) {
    try {
      const response = await this.ai.models.generateContent({
        model: "gemini-3-flash-preview",
        config: {
          tools: [{ googleSearch: {} }]
        },
        contents: `Verify this claim: "${claim}". Find at least 5 reliable sources and check for consensus.`
      });
      return {
        grounding: response?.candidates?.[0]?.groundingMetadata,
        rawText: response.text || "No verification text returned."
      };
    } catch (e) {
      console.error("Verification agent error:", e);
      return { grounding: null, rawText: "Verification failed." };
    }
  }

  private async trustScoreAgent(verification: any) {
    try {
      const response = await this.ai.models.generateContent({
        model: "gemini-3-flash-preview",
        config: { responseMimeType: "application/json" },
        contents: `Calculate a trust score (0-100) based on this verification data: ${JSON.stringify(verification)}. Return JSON with 'score' (number) and 'explanation' (string).`
      });
      return JSON.parse(response.text || '{"score": 50, "explanation": "Could not determine score."}');
    } catch (e) {
      console.error("Trust score agent error:", e);
      return { score: 50, explanation: "Error calculating trust score." };
    }
  }

  private async impactAnalysisAgent(claim: string, verification: any) {
    try {
      const response = await this.ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: `Analyze the potential real-world impact of this claim: "${claim}" given verification status: ${verification.rawText}. Focus on economic and social consequences.`
      });
      return { summary: response.text || "Impact analysis unavailable." };
    } catch (e) {
      console.error("Impact analysis error:", e);
      return { summary: "Error analyzing impact." };
    }
  }

  private async actionGenerationAgent(impact: any, trustScore: any) {
    try {
      const response = await this.ai.models.generateContent({
        model: "gemini-3-flash-preview",
        config: { responseMimeType: "application/json" },
        contents: `Generate 3 specific recommended actions for an autonomous agent based on impact: ${impact.summary} and trust score: ${trustScore.score}. Return JSON with 'recommendations' (array of strings).`
      });
      return JSON.parse(response.text || '{"recommendations": ["Further monitoring recommended"]}');
    } catch (e) {
      console.error("Action generation error:", e);
      return { recommendations: ["Manual review required."] };
    }
  }

  private async simulationAgent(actions: any) {
    try {
      const response = await this.ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: `Simulate the execution of these actions: ${JSON.stringify(actions)}. Show the before and after state of a hypothetical dashboard. Use a diff-like format with + and - for changes.`
      });
      return { outcome: response.text || "Simulation log unavailable." };
    } catch (e) {
      console.error("Simulation agent error:", e);
      return { outcome: "Error simulating actions." };
    }
  }
}
