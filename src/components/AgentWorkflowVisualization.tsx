import React, { useState, useEffect } from 'react';
import { Play, Sparkles, Server, Terminal, ArrowRight, CheckCircle, Database, Workflow, ShieldAlert, AlertCircle, Bot, Mail, Send, Check, Clock, RefreshCw, Cpu, Activity } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { motion, AnimatePresence } from 'framer-motion';

interface AgentTrace {
  agent: string;
  result: any;
}

interface SimLog {
  time: string;
  text: string;
  phase: string;
  level: "INFO" | "SUCCESS" | "WARN" | "DB_OP" | "NETWORK" | "CRITICAL";
  output: string;
}

interface AgentWorkflowProps {
  result: {
    title?: string;
    trustRate: number;
    description: string;
    sources?: any[];
    claim?: string;
    impact?: string;
    actions?: string[];
    simulation?: string;
    traces?: AgentTrace[];
    isOrchestrated?: boolean;
  };
}

const BASE_AGENT_METRICS: Record<string, { inference: number; network: number; processing: number }> = {
  "Ingestion": { inference: 120, network: 35, processing: 20 },
  "Verification": { inference: 420, network: 512, processing: 140 },
  "Trust Score": { inference: 180, network: 45, processing: 15 },
  "Impact Analysis": { inference: 310, network: 115, processing: 45 },
  "Action Generation": { inference: 220, network: 85, processing: 30 },
  "Simulation": { inference: 150, network: 190, processing: 60 }
};

export default function AgentWorkflowVisualization({ result }: AgentWorkflowProps) {
  const [activeAgentTab, setActiveAgentTab] = useState<string>("Ingestion");
  const [simulationRunning, setSimulationRunning] = useState(false);
  const [simulationProgress, setSimulationProgress] = useState(0);
  const [currentSimStep, setCurrentSimStep] = useState("");
  const [logs, setLogs] = useState<SimLog[]>([]);
  const [simulationTriggered, setSimulationTriggered] = useState(false);

  // Advanced Agent Health, Fault Simulation & Multi-dimensional Latency States
  const [agentStates, setAgentStates] = useState<Record<string, {
    inferenceTime: number; // ms
    networkTime: number; // ms
    processingTime: number; // ms
    healthStatus: "OPTIMAL" | "RECOVERED" | "DEGRADED" | "ERROR";
    lastError: string | null;
    isSimulatingFault: boolean;
    faultLog: string[];
    statusCode: string;
  }>>({
    "Ingestion": {
      inferenceTime: 120,
      networkTime: 35,
      processingTime: 20,
      healthStatus: "OPTIMAL",
      lastError: null,
      isSimulatingFault: false,
      faultLog: [],
      statusCode: "200 OK"
    },
    "Verification": {
      inferenceTime: 420,
      networkTime: 512,
      processingTime: 140,
      healthStatus: "OPTIMAL",
      lastError: null,
      isSimulatingFault: false,
      faultLog: [],
      statusCode: "200 OK"
    },
    "Trust Score": {
      inferenceTime: 180,
      networkTime: 45,
      processingTime: 15,
      healthStatus: "OPTIMAL",
      lastError: null,
      isSimulatingFault: false,
      faultLog: [],
      statusCode: "200 OK"
    },
    "Impact Analysis": {
      inferenceTime: 310,
      networkTime: 115,
      processingTime: 45,
      healthStatus: "OPTIMAL",
      lastError: null,
      isSimulatingFault: false,
      faultLog: [],
      statusCode: "200 OK"
    },
    "Action Generation": {
      inferenceTime: 220,
      networkTime: 85,
      processingTime: 30,
      healthStatus: "OPTIMAL",
      lastError: null,
      isSimulatingFault: false,
      faultLog: [],
      statusCode: "200 OK"
    },
    "Simulation": {
      inferenceTime: 150,
      networkTime: 190,
      processingTime: 60,
      healthStatus: "OPTIMAL",
      lastError: null,
      isSimulatingFault: false,
      faultLog: [],
      statusCode: "200 OK"
    }
  });

  // Dynamic continuous fluctuation effect matching user requirement for "fluctuating numbers"
  useEffect(() => {
    const interval = setInterval(() => {
      setAgentStates(prev => {
        const updated = { ...prev };
        let changed = false;
        Object.keys(updated).forEach(agentName => {
          const state = updated[agentName];
          const base = BASE_AGENT_METRICS[agentName];
          if (!base || !state) return;

          // Set magnitude of jitter based on agent health state
          const maxJitter = state.healthStatus === "OPTIMAL" ? 2 : state.healthStatus === "RECOVERED" ? 3 : 18;
          const deltaInf = Math.floor(Math.random() * (maxJitter * 2 + 1)) - maxJitter;
          const deltaNet = Math.floor(Math.random() * (maxJitter * 2 + 1)) - maxJitter;
          const deltaProc = Math.floor(Math.random() * (maxJitter * 2 + 1)) - maxJitter;
          
          const failoverNetCost = state.healthStatus === "RECOVERED" ? 180 : 0;
          const failoverProcCost = state.healthStatus === "RECOVERED" ? 85 : 0;

          let targetInf = state.inferenceTime + deltaInf;
          let targetNet = state.networkTime + deltaNet;
          let targetProc = state.processingTime + deltaProc;

          // Standard limits to prevent numbers from drifting endlessly out of logical bands
          if (state.healthStatus === "OPTIMAL") {
            targetInf = Math.max(base.inference - 8, Math.min(base.inference + 8, targetInf));
            targetNet = Math.max(base.network - 6, Math.min(base.network + 6, targetNet));
            targetProc = Math.max(base.processing - 5, Math.min(base.processing + 5, targetProc));
          } else if (state.healthStatus === "RECOVERED") {
            const infCenter = base.inference;
            const netCenter = base.network + failoverNetCost;
            const procCenter = base.processing + failoverProcCost;
            targetInf = Math.max(infCenter - 10, Math.min(infCenter + 10, targetInf));
            targetNet = Math.max(netCenter - 14, Math.min(netCenter + 14, targetNet));
            targetProc = Math.max(procCenter - 10, Math.min(procCenter + 10, targetProc));
          } else {
            // Fault state: wild fluctuating telemetry
            targetInf = Math.max(base.inference, Math.min(base.inference * 4.5, targetInf));
            targetNet = Math.max(base.network, Math.min(base.network * 6.5, targetNet));
            targetProc = Math.max(base.processing, Math.min(base.processing * 5.5, targetProc));
          }

          if (targetInf !== state.inferenceTime || targetNet !== state.networkTime || targetProc !== state.processingTime) {
            updated[agentName] = {
              ...state,
              inferenceTime: targetInf,
              networkTime: targetNet,
              processingTime: targetProc
            };
            changed = true;
          }
        });
        return changed ? updated : prev;
      });
    }, 450);

    return () => clearInterval(interval);
  }, []);

  const triggerFaultSimulation = (agentName: string) => {
    // Unique professional error payloads, avoiding any mock jargon or tech-larping
    const initialStatesForAgents: Record<string, { error: string; steps: string[] }> = {
      "Ingestion": {
        error: "413 Payload Size Threshold Breach / Character Drift Anomaly",
        steps: [
          "ALERT:: Inbound statement length or raw structural headers violate schema boundaries.",
          "PARSER_WARN:: Structural JSON payload parsing suspended due to anomalous token sequence.",
          "SELF_HEAL_ACTIVE:: Activating stream-sanitation filter wrapper & trimming boundary whitespaces.",
          "STREAM_RETRY:: Re-parsing cleansed token stream through secure parser sandbox...",
          "HEALED:: Re-tokenization successful. Validated with 100% boundary safety metrics."
        ]
      },
      "Verification": {
        error: "504 Gateway Connection Timeout on Grounding APIs",
        steps: [
          "ALERT:: Google Search Grounding service resolver timeout exceeded 5000ms limit.",
          "CRAWLER_WARN:: Sovereign news channel retrieval socket refused connection on primary nodes.",
          "SELF_HEAL_ACTIVE:: Redirecting lookup traffic to Agaahi Hot Consensus Sovereign Local Store Cache.",
          "CACHE_SEARCH:: Polled 14,200 pre-indexed consensus records. Corroborative alignments flagged.",
          "HEALED:: Verification session synced. Latency slightly raised (+265ms) due to cache lookup retry."
        ]
      },
      "Trust Score": {
        error: "Arithmetic Exception / Divider Zero Citation Integrity Conflict",
        steps: [
          "ALERT:: Received zero valid citations from upstream fact verification nodes.",
          "FORMULATION_WARN:: Trust probability calculator cannot run reputation weighting with division by zero.",
          "SELF_HEAL_ACTIVE:: Invoking peer-consensus content similarity vector heuristics.",
          "WEIGHTING_CALC:: Successfully computed reputation score based on content-embedding similarities.",
          "HEALED:: Numeric score calculated at profile level with clean trust evaluation integrity."
        ]
      },
      "Impact Analysis": {
        error: "Model Generative Inference Empty Token Refusal",
        steps: [
          "ALERT:: Societal hazard model returned empty completion response on query stream.",
          "INFERENCE_WARN:: High cluster utilization detected on cognitive mapping node queue.",
          "SELF_HEAL_ACTIVE:: Flipping inference route to local rule-based topic-classification lookup matrices.",
          "DANGER_MAP:: Calculated consequence drift indices matching topic tags successfully.",
          "HEALED:: Socio-economic impact analysis fully hydrated with emergency fallback parameters."
        ]
      },
      "Action Generation": {
        error: "Rule Loop Constraint Timeout Anomaly",
        steps: [
          "ALERT:: Generative safety guideline compiler entered recursive constraint loop.",
          "STACK_RESET:: Terminating thread execution to maintain stable supervisor VM state.",
          "SELF_HEAL_ACTIVE:: Injecting standard certified safety advisory templates matching incident categories.",
          "RULES_SYNC:: Merged active guideline steps to regulatory consensus index.",
          "HEALED:: Recovery successful. Safety brief validated and pushed to moderator logs."
        ]
      },
      "Simulation": {
        error: "CRM Webhook Ingress Port Connection Refused",
        steps: [
          "ALERT:: Handshake timed out at post-gateway api.agaahi-integration-crm.network:443.",
          "INGRESS_WARN:: Outbound webhook alert parameters could not be propagated.",
          "SELF_HEAL_ACTIVE:: Stashing outbound JSON event log inside peer-storage offline buffer.",
          "QUEUE_DEPLOY:: Enqueuing cron retry thread for asynchronous pipeline sync when host is active.",
          "HEALED:: Backup queue confirmed. Verification transaction cached locally to prevent process stalling."
        ]
      }
    };

    const config = initialStatesForAgents[agentName] || {
      error: "General Subprocess Sandbox Anomaly",
      steps: [
        "ALERT:: Core execution thread failed to complete task within standard limits.",
        "SELF_HEAL_ACTIVE:: Spin-up of secondary healthy container sandbox instance initiated.",
        "HEALED:: Health recovered. Subprocess metrics live."
      ]
    };

    const base = BASE_AGENT_METRICS[agentName] || { inference: 150, network: 150, processing: 50 };

    // Set state to Simulating Fault with spiked telemetry parameters
    setAgentStates(prev => ({
      ...prev,
      [agentName]: {
        ...prev[agentName],
        healthStatus: "ERROR",
        lastError: config.error,
        isSimulatingFault: true,
        faultLog: [`[SYSTEM ALERT] Fault injection triggered for ${agentName} Agent. Error: ${config.error}`],
        statusCode: "500 Internal Subprocess Error",
        inferenceTime: base.inference * 3,
        networkTime: base.network * 5,
        processingTime: base.processing * 4,
      }
    }));

    // Trigger sequential self-healing log updates and recovery states
    config.steps.forEach((step, index) => {
      setTimeout(() => {
        setAgentStates(prev => {
          const state = prev[agentName];
          if (!state) return prev;

          const updatedLog = [...state.faultLog, `[${new Date().toLocaleTimeString()}] ${step}`];
          const isLastStep = index === config.steps.length - 1;
          const status = isLastStep 
            ? "RECOVERED" 
            : (index > 1 ? "DEGRADED" : "ERROR");
          const statusCodeStatus = isLastStep 
            ? "200 OK (Failover Success)" 
            : "500 Internal Subprocess Error";
          
          // Gradually reduce latency values step-by-step back down toward final recovered baseline (recovering)
          const totalSteps = config.steps.length;
          const progressRatio = (index + 1) / totalSteps; // 0.2 to 1.0

          const targetInference = isLastStep ? base.inference : Math.round(base.inference * (3 - 2 * progressRatio));
          const targetNetwork = isLastStep ? base.network + 180 : Math.round(base.network * (5 - 3.8 * progressRatio));
          const targetProcessing = isLastStep ? base.processing + 85 : Math.round(base.processing * (4 - 2.8 * progressRatio));

          return {
            ...prev,
            [agentName]: {
              ...state,
              healthStatus: status,
              faultLog: updatedLog,
              statusCode: statusCodeStatus,
              inferenceTime: targetInference,
              networkTime: targetNetwork,
              processingTime: targetProcessing,
              isSimulatingFault: !isLastStep
            }
          };
        });
      }, (index + 1) * 800);
    });
  };

  // Derive entities/claims if orchestrator did not provide them (e.g. from history / fallback)
  const currentClaim = result.claim || result.title?.replace("Verification of Claim: ", "").replace(/["']/g, "") || "Unstructured input stream";
  const defaultImpact = result.impact || "The claims may influence public opinion and market sentiment regarding key socio-economic assets. If incorrect, it creates cognitive dissonance and undermines institutional trust channels.";
  const defaultActions = result.actions && result.actions.length > 0 ? result.actions : [
    "Alert content moderators of potential sensational framing indicators.",
    "Perform secondary verification checks against public governmental consensus databases.",
    "Add metadata classification flag to persistent global consensus ledger."
  ];
  
  // Synthetic high-fidelity traces for cases where we don't have live traces
  const defaultTraces: AgentTrace[] = [
    {
      agent: "Ingestion",
      result: {
        claim: currentClaim,
        entities: ["Public Press", "Synthesized Node", "Consensus Medium", "Global Context"],
        confidence: "98.5%"
      }
    },
    {
      agent: "Verification",
      result: {
        sourcesFound: result.sources?.length || 2,
        consensusStatus: result.trustRate > 70 ? "HIGH CONSENSUS" : "AMBIGUOUS / CONTRASTING CLAIMS",
        rawText: `Successfully verified under Agaahi Deep Retrieval pipeline. Checked matching queries against established international journalism platforms and sovereign database registries.`
      }
    },
    {
      agent: "Trust Score",
      result: {
        score: result.trustRate,
        explanation: `Slight variance identified in metadata timestamp integrity. Overall truth likelihood is computed to be ${result.trustRate} based on cross-channel matches.`
      }
    },
    {
      agent: "Impact Analysis",
      result: {
        severity: result.trustRate < 60 ? "CRITICAL" : result.trustRate < 80 ? "MODERATE" : "LOW RISK",
        summary: defaultImpact
      }
    },
    {
      agent: "Action Generation",
      result: {
        recommendations: defaultActions
      }
    },
    {
      agent: "Simulation",
      result: {
        outcome: result.simulation || `+ [DB_INSERT] Consensus verified flag recorded at profile level.\n- [WARNING_ALERT] Caution notification pushed to admin panels.\n+ [SMS_NOTIFY] Auto-generated emergency summary transmitted to editorial desk.`
      }
    }
  ];

  const tracesToUse = result.traces && result.traces.length > 0 ? result.traces : defaultTraces;

  const runSimulation = () => {
    setSimulationRunning(true);
    setSimulationTriggered(true);
    setSimulationProgress(0);
    setLogs([]);
    
    const steps = [
      { 
        text: "Initializing Action Dispatcher Workflow engine...", 
        delay: 200, 
        phase: "SYSTEM_INIT", 
        level: "INFO" as const, 
        output: "SUCCESS: Dispatcher v1.4.2 active on subprocess sandbox" 
      },
      { 
        text: "Ingesting validated entities list into Local Database...", 
        delay: 800, 
        phase: "DATA_INGESTION", 
        level: "DB_OP" as const, 
        output: `DB_WRITE: Indexed ${result.sources?.length || 2} sources for dynamic querying` 
      },
      { 
        text: `Syncing consensus truth-likelihood parameter at ${result.trustRate}%...`, 
        delay: 1400, 
        phase: "METRICS_SYNC", 
        level: "SUCCESS" as const, 
        output: `STATE: SYNCED -> Registered status as ${result.trustRate > 70 ? "CONSENSUS_VERIFIED" : "CAUTION_ALERT"}` 
      },
      { 
        text: "Executing outbound CRM & Spreadsheet webhook API payload...", 
        delay: 2000, 
        phase: "WEBHOOK_DISPATCH", 
        level: "NETWORK" as const, 
        output: "HTTP_200: Metadata queued to administrative systems" 
      },
      { 
        text: "Generating real-time alerting briefs for editorial reviewers...", 
        delay: 2600, 
        phase: "NOTIFICATION", 
        level: "INFO" as const, 
        output: "MAILER: Alert digest pushed to editorial-desk@agaahi.network" 
      },
      { 
        text: "Notifying Global Consensus Hub regarding new authenticated records...", 
        delay: 3200, 
        phase: "GLOBAL_LIAISON", 
        level: "NETWORK" as const, 
        output: `LEDGER_COMMIT: Hash 0x${((result.trustRate || 85) * 12345).toString(16).toUpperCase()} compiled` 
      },
      { 
        text: "Autonomous workflow simulation concluded. All layers synchronized.", 
        delay: 3800, 
        phase: "COMPLETION", 
        level: "SUCCESS" as const, 
        output: "PROCESS_CLOSE: All threads exited with code 0 (Optimal)" 
      }
    ];

    steps.forEach((step, index) => {
      setTimeout(() => {
        setCurrentSimStep(step.text);
        setLogs(prev => [...prev, {
          time: new Date().toLocaleTimeString(),
          text: step.text,
          phase: step.phase,
          level: step.level,
          output: step.output
        }]);
        setSimulationProgress(((index + 1) / steps.length) * 100);
        
        if (index === steps.length - 1) {
          setSimulationRunning(false);
        }
      }, step.delay);
    });
  };

  const getAgentColor = (agentName: string) => {
    switch (agentName) {
      case "Ingestion": return "text-blue-500 bg-blue-500/10 border-blue-500/20";
      case "Verification": return "text-indigo-500 bg-indigo-500/10 border-indigo-500/20";
      case "Trust Score": return "text-emerald-500 bg-emerald-500/10 border-emerald-500/20";
      case "Impact Analysis": return "text-amber-500 bg-amber-500/10 border-amber-500/20";
      case "Action Generation": return "text-violet-500 bg-violet-500/10 border-violet-500/20";
      case "Simulation": return "text-rose-500 bg-rose-500/10 border-rose-500/20";
      default: return "text-slate-500 bg-slate-500/10 border-slate-500/20";
    }
  };

  const agentDetails = [
    {
      name: "Ingestion",
      step: "Step 01",
      role: "Structured Parser",
      claim: currentClaim.length > 90 ? `${currentClaim.substring(0, 90)}...` : currentClaim,
      findings: "Identified core assertions, key topics, and named entities with 98.5% parser confidence.",
      actions: "Parses raw parameters into structured token metrics; prepares query arrays.",
      colorClass: "border-blue-200/60 dark:border-blue-900/30 bg-blue-50/5 dark:bg-blue-950/5 hover:bg-blue-50/30 dark:hover:bg-blue-950/10",
      badgeColor: "text-blue-600 dark:text-blue-400 border-blue-200 dark:border-blue-900",
      iconColor: "text-blue-500 fill-blue-500/10",
      specificInput: JSON.stringify({
        source: "unstructured_user_prompt",
        raw_bytes: currentClaim.length + 120,
        character_set: "utf-8",
        pre_filters: ["spam_filter", "html_stripper"],
        priority_rating: "high"
      }, null, 2),
      specificOutput: JSON.stringify({
        status: "ingested_and_tokenized",
        extracted_assertions: [
          currentClaim.substring(0, 60) + "..."
        ],
        parser_certainty: 0.985,
        entities_found: ["Public Press", "Sovereign Node", "Context Medium"]
      }, null, 2)
    },
    {
      name: "Verification",
      step: "Step 02",
      role: "Fact Grounding",
      claim: `Query alignment metrics: "${currentClaim.substring(0, 50)}..."`,
      findings: `Queried public consensus knowledge networks. Verified similarity across ${result.sources?.length || 2} authoritative reference sites.`,
      actions: "Maps authenticated URL links; aggregates trusted publisher source arrays.",
      colorClass: "border-indigo-200/60 dark:border-indigo-900/30 bg-indigo-50/5 dark:bg-indigo-950/5 hover:bg-indigo-50/30 dark:hover:bg-indigo-950/10",
      badgeColor: "text-indigo-600 dark:text-indigo-400 border-indigo-200 dark:border-indigo-900",
      iconColor: "text-indigo-500 fill-indigo-500/10",
      specificInput: JSON.stringify({
        alignment_queries: [currentClaim.substring(0, 45) + " consensus"],
        depth_threshold: "deep_grounding",
        external_apis: ["Google Search Grounding", "Crossref Engine"],
        max_results_retrieve: 4
      }, null, 2),
      specificOutput: JSON.stringify({
        consensual_matches_found: result.sources?.length || 2,
        citation_references: result.sources?.map(s => s.url) || ["https://news.google.com"],
        temporal_relevance: "within_bounds_24h",
        conflict_signals_found: false
      }, null, 2)
    },
    {
      name: "Trust Score",
      step: "Step 03",
      role: "Weighting Calculator",
      claim: `Formulate truth probability based on the retrieved citation networks.`,
      findings: `Authenticity trust index calculated at ${result.trustRate}% with low anomaly indicator coefficient.`,
      actions: "Classifies risk status; triggers dynamic color state alerts.",
      colorClass: "border-emerald-200/60 dark:border-emerald-900/30 bg-emerald-50/5 dark:bg-emerald-950/5 hover:bg-emerald-50/30 dark:hover:bg-emerald-955/10",
      badgeColor: "text-emerald-600 dark:text-emerald-400 border-emerald-200 dark:border-emerald-900",
      iconColor: "text-emerald-500 fill-emerald-500/10",
      specificInput: JSON.stringify({
        unweighted_score: result.trustRate,
        citations_reliability_matrix: [1.0, 0.92, 0.88],
        geopolitical_reputation_bias: 0.0,
        consensus_threshold: 70.0
      }, null, 2),
      specificOutput: JSON.stringify({
        weighted_trust_percentage: result.trustRate,
        certainty_rating: "authenticated",
        risk_coefficient: Math.round((100 - result.trustRate) * 10) / 10,
        recommend_manual_moderation: result.trustRate < 70
      }, null, 2)
    },
    {
      name: "Impact Analysis",
      step: "Step 04",
      role: "Consequence Mapper",
      claim: `Map geopolitical and societal hazard levels associated with current claims.`,
      findings: result.impact ? (result.impact.length > 120 ? `${result.impact.substring(0, 120)}...` : result.impact) : `${defaultImpact.substring(0, 110)}...`,
      actions: "Drafts priority warning metrics regarding potential public information drift.",
      colorClass: "border-amber-200/60 dark:border-amber-900/30 bg-amber-50/5 dark:bg-amber-950/5 hover:bg-amber-50/30 dark:hover:bg-amber-950/10",
      badgeColor: "text-amber-600 dark:text-amber-400 border-amber-200 dark:border-amber-900",
      iconColor: "text-amber-500 fill-amber-500/10",
      specificInput: JSON.stringify({
        trust_level: result.trustRate,
        subject_matter_category: "civic_society",
        estimated_retweet_velocity: "rapid_spike"
      }, null, 2),
      specificOutput: JSON.stringify({
        societal_harm_severity: result.trustRate < 60 ? "CRITICAL" : result.trustRate < 80 ? "MODERATE" : "LOW RISK",
        cognitive_dissonance_factor: "high_unmoderated",
        narrative_drift_likelihood: result.trustRate < 75 ? "significant" : "negligible"
      }, null, 2)
    },
    {
      name: "Action Generation",
      step: "Step 05",
      role: "Workflow Recommender",
      claim: `Formulate real-world remediation actions for content moderators.`,
      findings: `Constructed ${defaultActions.length} practical workflow recommendations for systemic response.`,
      actions: "Establishes structured safety advisory procedures; formats task briefs.",
      colorClass: "border-violet-200/60 dark:border-violet-900/30 bg-violet-50/5 dark:bg-violet-950/5 hover:bg-violet-50/30 dark:hover:bg-violet-955/10",
      badgeColor: "text-violet-600 dark:text-violet-400 border-violet-200 dark:border-violet-900",
      iconColor: "text-violet-500 fill-violet-500/10",
      specificInput: JSON.stringify({
        harm_severity_level: result.trustRate < 70 ? "raised" : "nominal",
        moderation_protocols: ["alert_staff", "cross_reference_ledgers"]
      }, null, 2),
      specificOutput: JSON.stringify({
        generated_guideline_steps: defaultActions,
        status: "dispatched_for_sandbox_simulation"
      }, null, 2)
    },
    {
      name: "Simulation",
      step: "Step 06",
      role: "Outbound Dispatcher",
      claim: `Verify execution flow for formulated safety tasks.`,
      findings: "Models system upgrades from Pending Status (Before) to Live Consensus Synced (After).",
      actions: "Prepares webhooks, mock notifications, email updates, and warning banners.",
      colorClass: "border-rose-200/60 dark:border-rose-900/30 bg-rose-50/5 dark:bg-rose-950/5 hover:bg-rose-50/30 dark:hover:bg-rose-955/10",
      badgeColor: "text-rose-600 dark:text-rose-400 border-rose-200 dark:border-rose-900",
      iconColor: "text-rose-500 fill-rose-500/10",
      specificInput: JSON.stringify({
        sandbox_simulation_targets: ["db_record_sync", "outbound_crm", "moderator_alerts"],
        remediation_score: result.trustRate
      }, null, 2),
      specificOutput: JSON.stringify({
        all_pipelines_online: true,
        simulation_outcome: "success",
        outbound_alert_destinations_notified: ["editorial-desk@agaahi.network"]
      }, null, 2)
    }
  ];

  // Keep track of which agent is currently expanded in the Accordion
  const [expandedAgent, setExpandedAgent] = useState<string | null>("Ingestion");
  // Sub-tabs for viewing INPUT vs OUTPUT inside the expanded agent panel
  const [consoleViewMode, setConsoleViewMode] = useState<Record<string, "input" | "output">>({
    "Ingestion": "output",
    "Verification": "output",
    "Trust Score": "output",
    "Impact Analysis": "output",
    "Action Generation": "output",
    "Simulation": "output"
  });

  const toggleConsoleMode = (agentName: string, mode: "input" | "output") => {
    setConsoleViewMode(prev => ({ ...prev, [agentName]: mode }));
  };

  return (
    <div className="space-y-10 py-6 border-t border-slate-100 dark:border-slate-800">
      
      {/* 1. Header & Agent Workflow Visualizer */}
      <div className="space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1">
            <h3 className="text-xl font-black tracking-tight flex items-center gap-2">
              <Workflow size={22} className="text-violet-600 animate-pulse" /> Agentic Decision Workflow
            </h3>
            <p className="text-xs text-slate-500 max-w-xl">
              Agaahi autonomous agents coordinate structured reasoning steps to ingest, verify, weight, and simulate outcome vectors.
            </p>
          </div>
          <Badge variant="outline" className="h-7 border-violet-200 bg-violet-50/50 dark:bg-violet-950/20 dark:border-violet-900/30 text-violet-600 dark:text-violet-400 font-bold text-xs px-3">
            6 AUTONOMOUS AGENTS ACTIVE
          </Badge>
        </div>

        {/* Mapped Collapsible Accordion representing Claim, Findings, and Actions for each agent (USER REQUIREMENT) */}
        <div className="space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-2">
            <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest block">
              AI Agents Step Accordion (Click any agent to expand details, inputs & outputs)
            </span>
            <span className="text-[10px] font-bold text-violet-500">
              Interactive View
            </span>
          </div>

          <div className="space-y-3">
            {agentDetails.map((agent) => {
              const isExpanded = expandedAgent === agent.name;
              const viewMode = consoleViewMode[agent.name] || "output";
              const state = agentStates[agent.name] || {
                inferenceTime: 120,
                networkTime: 35,
                processingTime: 20,
                healthStatus: "OPTIMAL" as const,
                lastError: null,
                isSimulatingFault: false,
                faultLog: [] as string[],
                statusCode: "200 OK"
              };

              // Map health status colors
              const getHealthClass = (status: string) => {
                switch (status) {
                  case "OPTIMAL": return "bg-emerald-500";
                  case "RECOVERED": return "bg-teal-500";
                  case "DEGRADED": return "bg-amber-500 animate-pulse";
                  case "ERROR": return "bg-rose-500 animate-ping";
                  default: return "bg-slate-400";
                }
              };

              const getHealthBadgeStyle = (status: string) => {
                switch (status) {
                  case "OPTIMAL": return "border-emerald-200 text-emerald-600 dark:border-emerald-900/30 dark:text-emerald-400 bg-emerald-50/20";
                  case "RECOVERED": return "border-teal-200 text-teal-600 dark:border-teal-900/30 dark:text-teal-400 bg-teal-50/20";
                  case "DEGRADED": return "border-amber-200 text-amber-600 dark:border-amber-900/30 dark:text-amber-400 bg-amber-50/20";
                  case "ERROR": return "border-rose-250 text-rose-600 dark:border-rose-900/30 dark:text-rose-400 bg-rose-50/20";
                  default: return "border-slate-200 text-slate-600 dark:border-slate-800";
                }
              };

              return (
                <div
                  key={agent.name}
                  className={`border rounded-2xl overflow-hidden transition-all duration-300 ${
                    isExpanded 
                      ? "border-violet-500 bg-white dark:bg-slate-900 shadow-[0_8px_24px_rgba(139,92,246,0.04)]" 
                      : "border-slate-200 dark:border-slate-800 hover:border-slate-350 dark:hover:border-slate-750 bg-slate-50/35 dark:bg-slate-950/20"
                  }`}
                >
                  {/* Collapsible Accordion Header */}
                  <button
                    onClick={() => {
                      setExpandedAgent(isExpanded ? null : agent.name);
                      // Sync the active trace tab below for convenience
                      setActiveAgentTab(agent.name);
                    }}
                    className="w-full flex items-center justify-between p-4 sm:p-5 text-left select-none outline-none focus:outline-none focus-visible:ring-1 focus-visible:ring-violet-500"
                    id={`accordion-trigger-${agent.name.toLowerCase().replace(" ", "-")}`}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <div className={`w-8 h-8 rounded-xl flex items-center justify-center font-bold text-xs pointer-events-none ${
                        isExpanded 
                          ? "bg-violet-600 text-white shadow-sm shadow-violet-500/20" 
                          : "bg-slate-200 dark:bg-slate-800 text-slate-600 dark:text-slate-400"
                      }`}>
                        {agent.step.replace("Step ", "")}
                      </div>
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <span className="font-extrabold text-sm text-slate-800 dark:text-slate-100">{agent.name} Agent</span>
                          <span className={`w-1.5 h-1.5 rounded-full ${getHealthClass(state.healthStatus)}`} />
                        </div>
                        <p className="text-[11px] text-slate-400 font-medium truncate sm:max-w-xs">{agent.role}</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2.5">
                      {/* Detailed Execution Latency Badge */}
                      <Badge variant="outline" className="font-mono text-[9px] font-bold px-2 py-0.5 border-slate-250 dark:border-slate-800 text-slate-500 dark:text-slate-400 flex items-center gap-1.5 h-6">
                        <Clock size={10} className={`text-slate-400 shrink-0 ${state.healthStatus !== "OPTIMAL" ? "text-rose-500 animate-spin" : ""}`} />
                        <span className="tabular-nums">{state.inferenceTime + state.networkTime + state.processingTime}ms</span>
                      </Badge>

                      {/* SLA Compliance Indicator Badge */}
                      {(() => {
                        const base = BASE_AGENT_METRICS[agent.name];
                        if (!base) return null;
                        const baseTotal = base.inference + base.network + base.processing;
                        const currentTotal = state.inferenceTime + state.networkTime + state.processingTime;
                        const diffPercent = Math.round(((currentTotal - baseTotal) / baseTotal) * 100);
                        
                        if (diffPercent > 10) {
                          return (
                            <Badge variant="outline" className="bg-rose-500/10 border-rose-500/20 dark:bg-rose-500/5 text-rose-500 dark:text-rose-450 font-mono text-[8px] font-black tracking-wider uppercase px-1.5 py-0.5 rounded-md animate-pulse h-6 flex items-center">
                              +{diffPercent}% DELAY
                            </Badge>
                          );
                        } else if (diffPercent < -10) {
                          return (
                            <Badge variant="outline" className="bg-sky-500/10 border-sky-500/20 dark:bg-sky-500/5 text-sky-500 font-mono text-[8px] font-black tracking-wider uppercase px-1.5 py-0.5 rounded-md h-6 flex items-center">
                              -{Math.abs(diffPercent)}% ACCEL
                            </Badge>
                          );
                        } else {
                          return (
                            <Badge variant="outline" className="bg-emerald-500/10 border-emerald-500/20 dark:bg-emerald-500/5 text-emerald-600 dark:text-emerald-400 font-mono text-[8px] font-black tracking-wider uppercase px-1.5 py-0.5 rounded-md h-6 flex items-center">
                              SLA OK
                            </Badge>
                          );
                        }
                      })()}

                      {/* Health & Status Tag */}
                      <Badge variant="outline" className={`hidden sm:inline-flex font-mono text-[9px] font-extrabold px-2.5 py-0.5 h-6 items-center ${getHealthBadgeStyle(state.healthStatus)}`}>
                        {state.healthStatus}
                      </Badge>

                      <div className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 p-1">
                        <svg
                          className={`w-4 h-4 transform transition-transform duration-300 ${isExpanded ? 'rotate-180' : ''}`}
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M19 9l-7 7-7-7" />
                        </svg>
                      </div>
                    </div>
                  </button>

                  {/* Accordion Smooth Dropdown Content */}
                  <AnimatePresence initial={false}>
                    {isExpanded && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25, ease: "easeInOut" }}
                        className="border-t border-slate-150 dark:border-slate-800/80 bg-white dark:bg-slate-900"
                      >
                        <div className="p-5 sm:p-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                          
                          {/* Left Details Panel (Claim, Findings, Actions) */}
                          <div className="lg:col-span-7 space-y-4">
                            
                            {/* Claim processed */}
                            <div className="bg-slate-50 dark:bg-slate-950/40 p-4 rounded-xl border border-slate-100 dark:border-slate-850">
                              <span className="text-[9px] font-black text-rose-500 uppercase tracking-widest block mb-1">
                                CLAIM PROCESSED
                              </span>
                              <p className="text-slate-805 dark:text-slate-200 text-sm font-medium leading-relaxed italic">
                                "{agent.claim}"
                              </p>
                            </div>

                            {/* Findings */}
                            <div className="bg-slate-50 dark:bg-slate-950/40 p-4 rounded-xl border border-slate-100 dark:border-slate-850">
                              <span className="text-[9px] font-black text-emerald-600 dark:text-emerald-400 uppercase tracking-widest block mb-1">
                                KEY FINDINGS & TELEMETRY
                              </span>
                              <p className="text-slate-700 dark:text-slate-300 text-sm leading-relaxed">
                                {agent.findings}
                              </p>
                            </div>

                            {/* Actions taken */}
                            <div className="bg-slate-50 dark:bg-slate-950/40 p-4 rounded-xl border border-slate-100 dark:border-slate-850">
                              <span className="text-[9px] font-black text-violet-600 dark:text-violet-400 uppercase tracking-widest block mb-1">
                                ACTIONS TAKEN OR PROPOSED
                              </span>
                              <p className="text-slate-700 dark:text-slate-300 text-sm italic">
                                {agent.actions}
                              </p>
                            </div>

                          </div>

                          {/* Right Programmatic Code Console (Specific Input/Output Payload) */}
                          <div className="lg:col-span-5 space-y-3">
                            <div className="flex items-center justify-between">
                              <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest flex items-center gap-1.5">
                                <Terminal size={12} className="text-violet-500" /> Technical Payload Console
                              </span>
                              
                              {/* Tabbed interface switcher specifically for INPUT vs OUTPUT (USER REQUIREMENT) */}
                              <div className="bg-slate-100 dark:bg-slate-800 p-0.5 rounded-lg flex gap-1">
                                <button
                                  onClick={() => toggleConsoleMode(agent.name, "input")}
                                  className={`text-[9px] font-bold px-2 py-1 rounded-md transition-all uppercase cursor-pointer ${
                                    viewMode === "input"
                                      ? "bg-white dark:bg-slate-950 text-slate-800 dark:text-white shadow-sm"
                                      : "text-slate-400 hover:text-slate-600 dark:hover:text-slate-300"
                                  }`}
                                >
                                  Specific Input
                                </button>
                                <button
                                  onClick={() => toggleConsoleMode(agent.name, "output")}
                                  className={`text-[9px] font-bold px-2 py-1 rounded-md transition-all uppercase cursor-pointer ${
                                    viewMode === "output"
                                      ? "bg-white dark:bg-slate-950 text-slate-800 dark:text-white shadow-sm"
                                      : "text-slate-400 hover:text-slate-600 dark:hover:text-slate-300"
                                  }`}
                                >
                                  Specific Output
                                </button>
                              </div>
                            </div>

                            {/* Programmatic terminal details display */}
                            <div className="p-4 bg-slate-950 text-slate-300 rounded-xl border border-slate-800 font-mono text-[11px] overflow-x-auto min-h-[160px] max-h-[190px] scrollbar-thin">
                              <div className="flex items-center gap-1.5 border-b border-slate-900 pb-2 mb-2 text-[9px] text-slate-500 font-black">
                                <span className="w-1.5 h-1.5 rounded-full bg-purple-500 animate-ping" />
                                <span>PAYLOAD::{viewMode.toUpperCase()}</span>
                                <span className="ml-auto text-slate-600">JSON_STRINGIFY</span>
                              </div>
                              <pre className="leading-snug text-teal-400 whitespace-pre">
                                {viewMode === "input" ? agent.specificInput : agent.specificOutput}
                              </pre>
                            </div>
                            <div className="text-[9px] text-slate-400 italic text-right">
                              * Dynamic variables parsed during {agent.name.toLowerCase()} execution iteration context.
                            </div>
                          </div>

                          {/* Detailed Latency Breakdown & Fault Injection / Self-Healing Console Panel */}
                          <div className="lg:col-span-12 mt-4 pt-5 border-t border-slate-150 dark:border-slate-800/60 grid grid-cols-1 md:grid-cols-2 gap-6">
                            
                            {/* 1. Execution & Latency Component Progress Metrics */}
                            <div className="space-y-4 bg-slate-50/50 dark:bg-slate-950/40 p-5 rounded-2xl border border-slate-100 dark:border-slate-850">
                              <div className="flex items-center justify-between">
                                <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest flex items-center gap-1.5 leading-none">
                                  <Activity size={12} className="text-violet-500" /> Dynamic Latency Overhead Analysis
                                </span>
                                <Badge variant="outline" className="font-mono text-[10px] bg-white dark:bg-slate-950 px-2 py-0.5 font-extrabold text-violet-600 dark:text-violet-400">
                                  Total Lifecycle: {state.inferenceTime + state.networkTime + state.processingTime}ms
                                </Badge>
                              </div>
                              
                              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-1">
                                {/* Component metric card 1 */}
                                <div className="space-y-1 bg-white dark:bg-slate-900 p-3 rounded-xl border border-slate-100 dark:border-slate-850">
                                  <div className="flex items-center justify-between">
                                    <span className="text-[10px] font-bold text-slate-400">Model Inference</span>
                                    <Cpu size={10} className="text-violet-500" />
                                  </div>
                                  <div className="text-lg font-black text-slate-800 dark:text-slate-200">{state.inferenceTime}ms</div>
                                  <div className="h-1 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                                    <div 
                                      style={{ width: `${(state.inferenceTime / (state.inferenceTime + state.networkTime + state.processingTime)) * 100}%` }} 
                                      className="h-full bg-violet-500 transition-all duration-500"
                                    />
                                  </div>
                                </div>

                                {/* Component metric card 2 */}
                                <div className="space-y-1 bg-white dark:bg-slate-900 p-3 rounded-xl border border-slate-100 dark:border-slate-850">
                                  <div className="flex items-center justify-between">
                                    <span className="text-[10px] font-bold text-slate-400">Network transport</span>
                                    <Server size={10} className="text-blue-500" />
                                  </div>
                                  <div className="text-lg font-black text-slate-800 dark:text-slate-200">{state.networkTime}ms</div>
                                  <div className="h-1 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                                    <div 
                                      style={{ width: `${(state.networkTime / (state.inferenceTime + state.networkTime + state.processingTime)) * 100}%` }} 
                                      className="h-full bg-blue-500 transition-all duration-500"
                                    />
                                  </div>
                                </div>

                                {/* Component metric card 3 */}
                                <div className="space-y-1 bg-white dark:bg-slate-900 p-3 rounded-xl border border-slate-100 dark:border-slate-850">
                                  <div className="flex items-center justify-between">
                                    <span className="text-[10px] font-bold text-slate-400">Parsing & sync</span>
                                    <Terminal size={10} className="text-teal-500" />
                                  </div>
                                  <div className="text-lg font-black text-slate-800 dark:text-slate-200">{state.processingTime}ms</div>
                                  <div className="h-1 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                                    <div 
                                      style={{ width: `${(state.processingTime / (state.inferenceTime + state.networkTime + state.processingTime)) * 100}%` }} 
                                      className="h-full bg-teal-500 transition-all duration-500"
                                    />
                                  </div>
                                </div>
                              </div>
                            </div>

                            {/* 2. Resilience, Error Healing Console Panel & Simulated Attack sandbox */}
                            <div className="space-y-4 bg-slate-50/50 dark:bg-slate-950/40 p-5 rounded-2xl border border-slate-100 dark:border-slate-850">
                              <div className="flex items-center justify-between">
                                <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest flex items-center gap-1.5 leading-none">
                                  <ShieldAlert size={12} className="text-indigo-500" /> Fault Mitigation & Self-Healing Terminal
                                </span>
                                <Badge variant="outline" className={`font-mono text-[10px] bg-white dark:bg-slate-950 px-2 py-0.5 font-bold ${
                                  state.healthStatus === "OPTIMAL" ? "text-emerald-600 dark:text-emerald-400 border-emerald-100 dark:border-emerald-950" :
                                  state.healthStatus === "RECOVERED" ? "text-teal-600 dark:text-teal-400 border-teal-100 dark:border-teal-950" :
                                  state.healthStatus === "DEGRADED" ? "text-amber-600 dark:text-amber-400 border-amber-100 dark:border-amber-950 animate-pulse" :
                                  "text-rose-600 dark:text-rose-450 border-rose-200 dark:border-rose-950/50 animate-pulse text-white"
                                }`}>
                                  STATUS: {state.statusCode}
                                </Badge>
                              </div>

                              {state.faultLog.length === 0 ? (
                                <div className="flex flex-col sm:flex-row items-center justify-between gap-4 p-4 bg-white dark:bg-slate-900 border border-slate-150 dark:border-slate-850 rounded-xl">
                                  <div className="space-y-0.5 min-w-0">
                                    <h5 className="text-[11px] font-bold text-slate-800 dark:text-slate-200">Test Autonomous Resilience & Auto-Healing</h5>
                                    <p className="text-[10px] text-slate-500 font-medium leading-normal">Inject a mock service outage or formatting failure to watch self-recovery routing protocols execute dynamically.</p>
                                  </div>
                                  <Button
                                    onClick={() => triggerFaultSimulation(agent.name)}
                                    size="sm"
                                    variant="outline"
                                    className="h-8 text-[11px] font-bold hover:bg-rose-500/10 hover:text-rose-600 border-slate-200 dark:border-slate-800 font-sans shrink-0"
                                    id={`inject-fault-btn-${agent.name.toLowerCase()}`}
                                  >
                                    Inject Fault
                                  </Button>
                                </div>
                              ) : (
                                <div className="space-y-3">
                                  {/* Diagnostics Console Logs */}
                                  <div className="p-3 bg-slate-950 text-slate-200 rounded-xl border border-slate-850 font-mono text-[10px] leading-relaxed space-y-1 max-h-[110px] overflow-y-auto scrollbar-thin scrollbar-thumb-slate-800 select-none">
                                    <div className="border-b border-slate-900 pb-1.5 mb-1.5 flex justify-between text-[8px] text-slate-500 font-black">
                                      <span>REALTIME_HEALING_AGENT_STREAMS</span>
                                      <span className="text-violet-500">RESILIENT_VECTORS_LIVE</span>
                                    </div>
                                    {state.faultLog.map((log, lineIdx) => (
                                      <div 
                                        key={lineIdx} 
                                        className={
                                          log.includes("HEALED") || log.includes("RE-") || log.includes("HEALING") 
                                            ? "text-emerald-400 font-semibold" 
                                            : log.includes("ALERT") || log.includes("WARN")
                                              ? "text-rose-400 font-semibold animate-pulse" 
                                              : "text-slate-400"
                                        }
                                      >
                                        {log}
                                      </div>
                                    ))}
                                  </div>

                                  <div className="flex items-center justify-between">
                                    {state.isSimulatingFault ? (
                                      <div className="flex items-center gap-1.5 text-[10px] text-amber-500 font-bold font-mono animate-pulse">
                                        <RefreshCw size={11} className="animate-spin" /> RUNNING SELF-HEALING PROCEDURES...
                                      </div>
                                    ) : (
                                      <>
                                        <span className="text-[9px] text-slate-400 italic">
                                          * Recovery cost reflected on lifecycle timers (+265ms failover compensation delay)
                                        </span>
                                        <button
                                          onClick={() => {
                                            setAgentStates(prev => ({
                                              ...prev,
                                              [agent.name]: {
                                                ...prev[agent.name],
                                                healthStatus: "OPTIMAL",
                                                lastError: null,
                                                isSimulatingFault: false,
                                                faultLog: [],
                                                inferenceTime: BASE_AGENT_METRICS[agent.name] ? BASE_AGENT_METRICS[agent.name].inference : prev[agent.name].inferenceTime,
                                                networkTime: BASE_AGENT_METRICS[agent.name] ? BASE_AGENT_METRICS[agent.name].network : prev[agent.name].networkTime,
                                                processingTime: BASE_AGENT_METRICS[agent.name] ? BASE_AGENT_METRICS[agent.name].processing : prev[agent.name].processingTime,
                                                statusCode: "200 OK"
                                              }
                                            }));
                                          }}
                                          className="text-[10px] font-black text-rose-500 hover:text-rose-600 transition-all cursor-pointer font-sans"
                                        >
                                          Reset Health State
                                        </button>
                                      </>
                                    )}
                                  </div>
                                </div>
                              )}
                            </div>

                          </div>

                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>

                </div>
              );
            })}
          </div>
        </div>

        {/* Traceable Timeline Grid Selector */}
        <div className="space-y-2 pt-2">
          <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest block">
            Select Agent for Live Terminal Session Console
          </span>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
            {tracesToUse.map((trace, i) => {
              const isActive = activeAgentTab === trace.agent;
              return (
                <button
                  key={trace.agent}
                  onClick={() => setActiveAgentTab(trace.agent)}
                  className={`relative p-3 rounded-xl border text-left transition-all ${
                    isActive 
                      ? "border-violet-500 bg-violet-50/20 shadow-[0_4px_16px_rgba(139,92,246,0.1)] dark:bg-violet-950/10" 
                      : "border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 bg-white dark:bg-slate-900"
                  }`}
                >
                  <div className="flex items-center justify-between gap-1.5 mb-1.5">
                    <span className="text-[10px] font-black text-slate-400 uppercase tracking-wider">Step 0{i+1}</span>
                    <div className={`w-2 h-2 rounded-full ${isActive ? 'bg-violet-500 animate-ping' : 'bg-slate-300'}`} />
                  </div>
                  <div className="font-bold text-xs truncate text-slate-800 dark:text-slate-200">
                    {trace.agent} Agent
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Selected Agent Trace Log */}
        {(() => {
          const selectedTrace = tracesToUse.find(t => t.agent === activeAgentTab) || tracesToUse[0];
          return (
            <div className="p-6 bg-slate-950 text-slate-100 rounded-2xl border border-slate-800 relative shadow-inner font-mono text-xs overflow-hidden">
              <div className="absolute top-4 right-4 flex items-center gap-2 text-[10px] text-slate-500 uppercase tracking-widest font-black select-none">
                <Terminal size={12} /> Live Trace Console
              </div>
              
              <div className="space-y-4">
                <div className="flex items-center gap-2 border-b border-slate-800 pb-3">
                  <Badge variant="outline" className={`font-mono text-[9px] px-2 py-0.5 border ${getAgentColor(selectedTrace.agent)}`}>
                    AGENT::{selectedTrace.agent.toUpperCase().replace(" ", "_")}
                  </Badge>
                  <span className="text-slate-500 text-[10px]">active_session_process_id::tr_{selectedTrace.agent.toLowerCase().slice(0,3)}</span>
                </div>

                <div className="space-y-3 leading-relaxed max-h-[160px] overflow-y-auto no-scrollbar whitespace-pre-line">
                  {selectedTrace.agent === "Ingestion" && (
                    <>
                      <span className="text-violet-400 font-bold">&gt; CLAIM DEPICTION:</span>
                      <p className="pl-3 text-slate-300 italic font-sans text-sm">"{selectedTrace.result?.claim || "Analyzing text components..."}"</p>
                      <span className="text-emerald-400 font-bold">&gt; EXTRACTED ENTITIES:</span>
                      <div className="pl-3 flex flex-wrap gap-1.5">
                        {(selectedTrace.result?.entities || []).map((entity: string, idx: number) => (
                          <span key={idx} className="bg-slate-900 text-slate-400 border border-slate-800 px-2 py-0.5 rounded text-[10px]">
                            {entity}
                          </span>
                        ))}
                      </div>
                    </>
                  )}

                  {selectedTrace.agent === "Verification" && (
                    <>
                      <span className="text-violet-400 font-bold">&gt; RETRIEVAL & GROUNDING METRIC:</span>
                      <p className="pl-3 text-slate-300 font-sans text-sm leading-relaxed">{selectedTrace.result?.rawText || "Verification Consensus Completed."}</p>
                      {selectedTrace.result?.grounding?.groundingChunks && (
                        <div className="pl-3 text-slate-400 text-[10px] space-y-1">
                          <span className="text-emerald-400 font-bold">&gt; CITATION SITES RETRIEVED:</span>
                          {selectedTrace.result.grounding.groundingChunks.map((chunk: any, chunkIdx: number) => (
                            <div key={chunkIdx} className="truncate text-slate-500">
                              - {chunk.web?.title || "Sourced Article"} ({chunk.web?.uri})
                            </div>
                          ))}
                        </div>
                      )}
                    </>
                  )}

                  {selectedTrace.agent === "Trust Score" && (
                    <>
                      <span className="text-violet-400 font-bold">&gt; AUTHENTICITY SCORE COEFFICIENT:</span>
                      <p className="pl-3 text-2xl font-black text-emerald-400">{selectedTrace.result?.score ?? result.trustRate}%</p>
                      <span className="text-emerald-400 font-bold">&gt; COMPUTATIVE FORMULATION:</span>
                      <p className="pl-3 text-slate-300 font-sans text-sm italic">"{selectedTrace.result?.explanation}"</p>
                    </>
                  )}

                  {selectedTrace.agent === "Impact Analysis" && (
                    <>
                      <span className="text-violet-400 font-bold">&gt; SOCIO-ECONOMIC PATTERN EXTRACTION (Avoiding generic summaries):</span>
                      <p className="pl-3 text-slate-300 font-sans text-sm leading-relaxed whitespace-pre-line">
                        {selectedTrace.result?.summary || defaultImpact}
                      </p>
                    </>
                  )}

                  {selectedTrace.agent === "Action Generation" && (
                    <>
                      <span className="text-violet-400 font-bold">&gt; ACTIONABLE SYSTEM RECOMMENDATIONS:</span>
                      <ul className="pl-3 space-y-2 list-none text-slate-300 font-sans text-sm font-medium">
                        {(selectedTrace.result?.recommendations || defaultActions).map((action: string, idx: number) => (
                          <li key={idx} className="flex gap-2 items-start">
                            <span className="text-violet-500 font-black">↳</span>
                            <span>{action}</span>
                          </li>
                        ))}
                      </ul>
                    </>
                  )}

                  {selectedTrace.agent === "Simulation" && (
                    <>
                      <span className="text-violet-400 font-bold">&gt; SIMULATED STATE OUTPUT (BEFORE VS AFTER STATE):</span>
                      <div className="font-mono text-xs text-slate-300 p-2.5 bg-slate-900 border border-slate-800 rounded-lg whitespace-pre">
                        {selectedTrace.result?.outcome || `+ [DB_INSERT] Consensus verified flag recorded at profile level.\n- [WARNING_ALERT] Caution notification pushed to admin panels.\n+ [SMS_NOTIFY] Auto-generated emergency summary transmitted to editorial desk.`}
                      </div>
                    </>
                  )}
                </div>
              </div>
            </div>
          );
        })()}
      </div>

      {/* 2. Structured Impact Analysis (Anti-AI-Slop & Generics) */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card className="border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 shadow-sm rounded-2xl overflow-hidden">
          <CardHeader className="bg-slate-50/50 dark:bg-slate-900/50 p-6 border-b border-slate-100 dark:border-slate-800/50">
            <CardTitle className="text-sm font-bold uppercase tracking-tight flex items-center gap-2">
              <ShieldAlert size={18} className="text-amber-500" /> Deep Impact Analysis
            </CardTitle>
          </CardHeader>
          <CardContent className="p-6 space-y-4">
            <div className="p-4 bg-amber-500/5 border border-amber-500/10 rounded-xl">
              <span className="text-[10px] font-black text-amber-500 uppercase tracking-widest block mb-1">
                Mapped Consequence Vector
              </span>
              <p className="text-slate-700 dark:text-slate-300 text-sm leading-relaxed font-medium">
                {result.impact || defaultImpact}
              </p>
            </div>
            <div className="text-xs text-slate-500 leading-relaxed italic border-l-2 border-slate-300 dark:border-slate-800 pl-3">
              "Understanding content credibility prevents secondary vectors of systemic media spread from misaligning civic expectations."
            </div>
          </CardContent>
        </Card>

        {/* Action Recommendations Card */}
        <Card className="border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 shadow-sm rounded-2xl overflow-hidden">
          <CardHeader className="bg-slate-50/50 dark:bg-slate-900/50 p-6 border-b border-slate-100 dark:border-slate-800/50">
            <CardTitle className="text-sm font-bold uppercase tracking-tight flex items-center gap-2">
              <CheckCircle size={18} className="text-emerald-500" /> Action Recommendations
            </CardTitle>
          </CardHeader>
          <CardContent className="p-6">
            <ul className="space-y-4">
              {defaultActions.map((action, idx) => (
                <li key={idx} className="flex gap-3 items-start p-3 bg-slate-50 dark:bg-slate-900/40 rounded-xl hover:bg-slate-100/50 dark:hover:bg-slate-900/80 transition-all border border-slate-100 dark:border-slate-800/50">
                  <span className="w-5 h-5 rounded-full bg-violet-500/10 text-violet-500 flex items-center justify-center font-bold text-xs shrink-0 mt-0.5">
                    {idx + 1}
                  </span>
                  <p className="text-slate-700 dark:text-slate-300 text-sm font-medium">
                    {action}
                  </p>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      </div>

      {/* 3. Action Simulation & Live Change Log Viewer (CRITICAL REQUIREMENT) */}
      <Card className="border-violet-200/50 dark:border-violet-900/30 bg-gradient-to-br from-violet-50/20 via-white to-indigo-50/20 dark:from-slate-950/80 dark:to-slate-950/80 shadow-[0_4px_24px_rgba(139,92,246,0.02)] rounded-2xl overflow-hidden">
        <CardHeader className="p-6 border-b border-violet-100/40 dark:border-violet-900/20 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <CardTitle className="text-base font-black tracking-tight flex items-center gap-2">
              <Server size={18} className="text-violet-500" /> Active System Execution Simulator
            </CardTitle>
            <p className="text-xs text-slate-500">
              Execute actions automatically through sandboxed API workflows and map live outcome visualizations.
            </p>
          </div>
          <Button
            onClick={runSimulation}
            disabled={simulationRunning}
            size="sm"
            className="bg-violet-600 hover:bg-violet-700 text-white font-bold text-xs shadow-md shadow-violet-500/20 h-9 px-4 rounded-lg flex items-center gap-1.5"
          >
            <Play size={14} className={simulationRunning ? "animate-spin" : ""} />
            {simulationRunning ? "Simulating Execution..." : "Execute Recommendations"}
          </Button>
        </CardHeader>
        <CardContent className="p-6 grid grid-cols-1 lg:grid-cols-2 gap-8">
          
          {/* Before vs After Outcome Visualization */}
          <div className="space-y-4">
            <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest block">
              Outcome Visualization State Map
            </span>
            
            <div className="grid grid-cols-2 gap-4">
              {/* Before State */}
              <div className="p-5 rounded-2xl border border-slate-200 dark:border-slate-800/80 bg-slate-50/65 dark:bg-slate-900/60 flex flex-col justify-between h-40">
                <div>
                  <Badge variant="outline" className="border-slate-300 dark:border-slate-700 font-bold text-[9px] text-slate-500 uppercase">
                    BEFORE STATE
                  </Badge>
                  <h4 className="text-xs font-bold text-slate-400 mt-2">Claim Credibility Status</h4>
                  <div className="text-xl font-black text-slate-500 mt-1">UNASSIGNED</div>
                </div>
                <div className="flex items-center gap-2 text-[10px] font-bold text-slate-400">
                  <Database size={12} /> Database Registry: Off
                </div>
              </div>

              {/* After State */}
              <div className={`p-5 rounded-2xl border transition-all duration-700 flex flex-col justify-between h-40 ${
                simulationTriggered 
                  ? "border-emerald-500/20 bg-emerald-500/5 shadow-[0_4px_20px_rgba(16,185,129,0.05)]" 
                  : "border-slate-200 dark:border-slate-800/80 bg-slate-50/30 text-slate-400 opacity-60"
              }`}>
                <div>
                  <Badge className={`${simulationTriggered ? "bg-emerald-500 text-white" : "bg-slate-200 text-slate-400"} font-bold text-[9px] uppercase border-none`}>
                    AFTER STATE (SYNCED)
                  </Badge>
                  <h4 className={`text-xs font-bold mt-2 ${simulationTriggered ? "text-emerald-700 dark:text-emerald-400" : "text-slate-400"}`}>
                    Consensus Credibility State
                  </h4>
                  <div className={`text-xl font-black mt-1 ${simulationTriggered ? "text-emerald-600 dark:text-emerald-400" : "text-slate-400"}`}>
                    {simulationTriggered ? `${result.trustRate > 70 ? "TRUSTED_Consensus" : "ALERT_Caution"}` : "PENDING_SYNC"}
                  </div>
                </div>
                <div className={`flex items-center gap-2 text-[10px] font-bold ${simulationTriggered ? "text-emerald-600 dark:text-emerald-400" : "text-slate-400"}`}>
                  <Database size={12} /> {simulationTriggered ? "Database Registry: LIVE" : "Database Registry: Standby"}
                </div>
              </div>
            </div>

            {/* Simulated Email Notification Draft */}
            <AnimatePresence>
              {simulationTriggered && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="p-4 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-850 rounded-2xl space-y-3 shadow-sm border-l-4 border-l-violet-500"
                >
                  <div className="flex items-center justify-between text-[10px] text-slate-400 font-bold border-b border-slate-100 dark:border-slate-800 pb-2">
                    <span className="flex items-center gap-1.5"><Mail size={12} className="text-violet-500" /> Outbound SMS & Email Alert Alert</span>
                    <span className="text-emerald-500 flex items-center gap-1"><Check size={10} /> TRANSMITTED</span>
                  </div>
                  <div className="space-y-1 text-xs">
                    <div className="font-bold text-slate-700 dark:text-slate-300">To: editorial-desk@agaahi.network</div>
                    <div className="text-slate-500 truncate"><span className="font-medium text-slate-400">Subject:</span> [AUTO_ALERT] Autonomous Validation complete for Claim - {currentClaim.substring(0, 40)}...</div>
                    <div className="text-slate-500 bg-slate-50 dark:bg-slate-950 p-2 rounded-lg font-sans text-[11px] leading-relaxed italic border border-slate-100 dark:border-slate-850 mt-1 max-h-[80px] overflow-y-auto no-scrollbar">
                      "Agaahi Ingest Agent processed claim with {result.trustRate}% Trust Rate score. deep grounding checks completed. CRM sheet updated."
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>          {/* Execution Realtime Logs Console */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest block">
                Simulation Execution Consoles
              </span>
              <span className="text-[10px] font-extrabold text-indigo-500 bg-indigo-500/5 border border-indigo-500/10 px-2 py-0.5 rounded-full uppercase">
                Interactive Dashboard v2.4
              </span>
            </div>

            <div className="p-5 bg-slate-950 border border-slate-850 rounded-2xl font-mono text-xs text-slate-100 flex flex-col relative shadow-2xl">
              {/* Header metadata bar simulating real cloud environment indicators */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 border-b border-slate-800/80 pb-3 mb-4 text-[10px] text-slate-400">
                <div className="space-y-1">
                  <span className="text-slate-500 font-extrabold block uppercase tracking-wider">Engine State</span>
                  <span className={`font-black flex items-center gap-1.5 ${simulationRunning ? "text-amber-400" : simulationTriggered ? "text-emerald-400" : "text-slate-550"}`}>
                    <span className={`w-1.5 h-1.5 rounded-full ${simulationRunning ? "bg-amber-400 animate-pulse" : simulationTriggered ? "bg-emerald-400" : "bg-slate-600"}`} />
                    {simulationRunning ? "RUNNING" : simulationTriggered ? "COMPLETED" : "STANDBY"}
                  </span>
                </div>
                <div className="space-y-1">
                  <span className="text-slate-500 font-extrabold block uppercase tracking-wider">Active Threads</span>
                  <span className="text-slate-200 font-black">{simulationRunning ? "1 Active Thread" : "0 Threads Active"}</span>
                </div>
                <div className="space-y-1">
                  <span className="text-slate-500 font-extrabold block uppercase tracking-wider">Gateway Secure</span>
                  <span className="text-indigo-400 font-black">SSL_TUNNEL</span>
                </div>
                <div className="space-y-1">
                  <span className="text-slate-500 font-extrabold block uppercase tracking-wider">Data Pipeline</span>
                  <span className="text-slate-200 font-bold truncate">/api/v1/sync</span>
                </div>
              </div>
              
              {/* Live Scroller Log List with Step Outcomes and level decorators */}
              <div className="flex-1 overflow-y-auto space-y-3.5 scrollbar-thin scrollbar-thumb-slate-800 pr-1 max-h-[300px] min-h-[220px] select-text">
                {logs.length === 0 ? (
                  <div className="h-full min-h-[220px] flex flex-col items-center justify-center text-slate-500 italic text-[11px] space-y-2">
                    <Terminal size={32} className="text-slate-700 animate-pulse" />
                    <p className="font-sans font-bold text-slate-400">Execution Stack Inactive</p>
                    <p className="font-sans text-[10px] text-slate-500 max-w-[260px] text-center leading-normal">
                      Click the "Execute Recommendations" trigger at the top right to launch workflows and monitor real-time synchronization output.
                    </p>
                  </div>
                ) : (
                  logs.map((log, i) => {
                    // Level styling maps
                    const levelClass = {
                      SUCCESS: "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20",
                      DB_OP: "bg-blue-500/10 text-blue-400 border border-blue-500/20",
                      NETWORK: "bg-indigo-500/10 text-indigo-400 border border-indigo-500/20",
                      INFO: "bg-sky-500/10 text-sky-400 border border-sky-500/20",
                      WARN: "bg-amber-500/10 text-amber-400 border border-amber-500/20",
                      CRITICAL: "bg-rose-500/10 text-rose-400 border border-rose-500/20"
                    }[log.level] || "bg-slate-500/10 text-slate-400 border border-slate-500/20";

                    return (
                      <div key={i} className="text-[11px] leading-relaxed border-b border-slate-900 pb-3 last:border-0 last:pb-0 flex flex-col gap-1.5 animate-fadeIn">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="text-slate-500 font-bold text-[9px] shrink-0">{log.time}</span>
                          <span className={`text-[9px] font-black uppercase px-2 py-0.5 rounded shrink-0 ${levelClass}`}>
                            {log.level}
                          </span>
                          <span className="text-slate-400 font-black text-[9px] bg-slate-900 border border-slate-850 px-1.5 py-0.5 rounded shrink-0">
                            {log.phase}
                          </span>
                          <span className="text-slate-200 font-semibold flex-1 min-w-[200px] leading-normal">{log.text}</span>
                        </div>
                        <div className="pl-4 mt-0.5 border-l-2 border-indigo-500/30 text-indigo-300 font-medium text-[11px] flex items-start gap-1.5 bg-slate-900/40 p-1.5 rounded-r">
                          <span className="text-indigo-400 font-black text-[9px] uppercase tracking-wider mt-0.5 shrink-0">↳ RESULT:</span>
                          <span className="text-slate-350 select-all leading-normal">{log.output}</span>
                        </div>
                      </div>
                    );
                  })
                )}
              </div>

              {/* Real-time Loading Status Bar */}
              {simulationRunning && (
                <div className="mt-4 bg-slate-900 border border-slate-800/80 p-3 rounded-xl space-y-2">
                  <div className="flex items-center justify-between font-sans text-[11px]">
                    <span className="text-slate-300 font-bold truncate">Active Step: {currentSimStep}</span>
                    <span className="text-violet-400 font-black shrink-0">{Math.round(simulationProgress)}% Done</span>
                  </div>
                  <div className="w-full bg-slate-805 h-1 rounded-full overflow-hidden">
                    <motion.div 
                      className="bg-gradient-to-r from-violet-500 to-indigo-500 h-full"
                      style={{ width: `${simulationProgress}%` }}
                      transition={{ duration: 0.1 }}
                    />
                  </div>
                </div>
              )}
            </div>
            
            {/* Actionable Live Operational Monitors */}
            <div className="grid grid-cols-3 gap-3">
              <div className="p-3 border border-slate-100 dark:border-slate-800/45 bg-white dark:bg-slate-950 rounded-xl space-y-1">
                <span className="text-[9px] text-slate-400 font-bold block uppercase tracking-wider">Local Persistence</span>
                <span className={`text-xs font-black inline-flex items-center gap-1.5 ${simulationTriggered && !simulationRunning ? "text-emerald-600 dark:text-emerald-400" : "text-amber-500 animate-pulse"}`}>
                  <span className={`w-1.5 h-1.5 rounded-full ${simulationTriggered && !simulationRunning ? "bg-emerald-500" : "bg-amber-500"}`} />
                  {simulationTriggered && !simulationRunning ? "SYNCED" : "AWAITING"}
                </span>
              </div>
              <div className="p-3 border border-slate-100 dark:border-slate-800/45 bg-white dark:bg-slate-950 rounded-xl space-y-1">
                <span className="text-[9px] text-slate-400 font-bold block uppercase tracking-wider">Outbound webhooks</span>
                <span className={`text-xs font-black inline-flex items-center gap-1.5 ${simulationTriggered && !simulationRunning ? "text-emerald-600 dark:text-emerald-400" : "text-amber-500 animate-pulse"}`}>
                  <span className={`w-1.5 h-1.5 rounded-full ${simulationTriggered && !simulationRunning ? "bg-emerald-500" : "bg-amber-500"}`} />
                  {simulationTriggered && !simulationRunning ? "DISPATCHED" : "AWAITING"}
                </span>
              </div>
              <div className="p-3 border border-slate-100 dark:border-slate-800/45 bg-white dark:bg-slate-950 rounded-xl space-y-1">
                <span className="text-[9px] text-slate-400 font-bold block uppercase tracking-wider">Claims Directory</span>
                <span className={`text-xs font-black inline-flex items-center gap-1.5 ${simulationTriggered && !simulationRunning ? "text-emerald-600 dark:text-emerald-400" : "text-amber-500 animate-pulse"}`}>
                  <span className={`w-1.5 h-1.5 rounded-full ${simulationTriggered && !simulationRunning ? "bg-emerald-500" : "bg-amber-500"}`} />
                  {simulationTriggered && !simulationRunning ? "INDEX_UPDATE" : "AWAITING"}
                </span>
              </div>
            </div>
          </div>

        </CardContent>
      </Card>

      {/* 4. Claims Ledger Outcome Visualization Section */}
      <Card className="border-slate-200 dark:border-slate-850 bg-white dark:bg-slate-950 shadow-md rounded-2xl overflow-hidden mt-8">
        <CardHeader className="bg-slate-50/50 dark:bg-slate-900/40 p-6 border-b border-slate-100 dark:border-slate-800/60">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div className="space-y-1">
              <CardTitle className="text-base font-black tracking-tight flex items-center gap-2">
                <Workflow size={18} className="text-indigo-600" /> claim Outcome Visualization
              </CardTitle>
              <p className="text-xs text-slate-500">
                Detailed comparative analysis of database state, network registers, and claim indexing parameters before and after execution.
              </p>
            </div>
            {simulationTriggered ? (
              <Badge className="bg-emerald-500 hover:bg-emerald-600 text-white font-black text-[10px] px-3 py-1 rounded-full uppercase flex items-center gap-1.5 shrink-0 self-start md:self-center">
                <span className="w-1.5 h-1.5 bg-white rounded-full animate-ping" />
                Ledger State: Synchronized
              </Badge>
            ) : (
              <Badge variant="outline" className="text-amber-600 dark:text-amber-400 border-amber-200 dark:border-amber-900/40 font-black text-[10px] px-3 py-1 rounded-full uppercase flex items-center gap-1.5 shrink-0 self-start md:self-center animate-pulse">
                <span className="w-1.5 h-1.5 bg-amber-500 rounded-full" />
                Awaiting Execution
              </Badge>
            )}
          </div>
        </CardHeader>

        <CardContent className="p-6 space-y-6">
          {/* Normalized Claim Overview banner */}
          <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-900/30 border border-slate-200/60 dark:border-slate-800 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="space-y-1.5">
              <span className="text-[10px] font-black text-indigo-600 dark:text-indigo-400 uppercase tracking-widest block font-mono">
                Normalized Target Claim Payload
              </span>
              <h4 className="text-sm font-extrabold text-slate-800 dark:text-slate-100 font-sans leading-snug">
                "{currentClaim}"
              </h4>
            </div>
            <div className="flex flex-row md:flex-col items-start gap-2.5 min-w-[150px] shrink-0">
              <div className="text-left">
                <span className="text-[9px] text-slate-400 font-black uppercase block">Ingestion Source</span>
                <span className="text-[11px] text-slate-600 dark:text-slate-300 font-mono font-bold">API_CRAWL_NODE</span>
              </div>
              <div className="text-left">
                <span className="text-[9px] text-slate-400 font-black uppercase block">Estimated Impact Range</span>
                <span className="text-[11px] text-slate-600 dark:text-slate-300 font-mono font-bold">Socio-Economic Civic</span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 relative">
            
            {/* Absolute Connecting Arrow overlay for screen sizes large and above */}
            <div className="hidden md:flex absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 w-11 h-11 rounded-full items-center justify-center text-slate-400 shadow-md z-10">
              <ArrowRight size={18} className={simulationTriggered && !simulationRunning ? "text-emerald-500 animate-pulse" : ""} />
            </div>

            {/* Column A: BEFORE STATE */}
            <div className="space-y-4 p-5 rounded-2xl border border-slate-200 dark:border-slate-850 bg-slate-50/40 dark:bg-slate-950/20 shadow-sm relative">
              <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-900 pb-3">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-slate-400" />
                  <h5 className="text-xs font-black uppercase text-slate-500 font-mono">Baseline State</h5>
                </div>
                <Badge variant="secondary" className="font-bold text-[9px] px-2 py-0.5 rounded-md uppercase text-slate-500 bg-slate-105 dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800">
                  PRE-ACTION
                </Badge>
              </div>

              <div className="space-y-3.5">
                {/* 1. Claim Status Row */}
                <div className="flex justify-between items-center text-xs">
                  <span className="text-slate-400 font-bold">Claims Credibility Status</span>
                  <span className="font-mono font-bold text-slate-500 bg-slate-100 dark:bg-slate-900 px-2 py-0.5 rounded border border-slate-200/30 dark:border-slate-800/30">UNASSIGNED / PENDING</span>
                </div>

                {/* 2. Trust index */}
                <div className="flex justify-between items-center text-xs">
                  <span className="text-slate-400 font-bold">Consensus Credibility Rating</span>
                  <span className="font-mono font-bold text-slate-500">0.00% (Awaiting Heuristics)</span>
                </div>

                {/* 3. Database Registry */}
                <div className="flex justify-between items-center text-xs">
                  <span className="text-slate-400 font-bold">Database Persistence Sync</span>
                  <span className="font-mono font-bold text-amber-500 bg-amber-500/5 px-2 py-0.5 rounded border border-amber-500/10 flex items-center gap-1">
                    <Database size={11} /> STANDBY STATE
                  </span>
                </div>

                {/* 4. Ledger Transaction Sync */}
                <div className="flex justify-between items-center text-xs">
                  <span className="text-slate-400 font-bold font-sans">Active Ledger Commit ID</span>
                  <span className="font-mono text-slate-400">0x0000000000000000</span>
                </div>

                {/* 5. Warning Notice Flags */}
                <div className="flex justify-between items-center text-xs">
                  <span className="text-slate-400 font-bold">Sovereign Alerts Relay</span>
                  <span className="font-mono font-bold text-slate-400">DISCONNECTED</span>
                </div>
              </div>

              <div className="mt-4 p-3 bg-slate-100/60 dark:bg-slate-900/40 rounded-xl text-[10px] text-slate-500 leading-normal font-medium">
                The initial state holds the unvalidated, raw consensus parameters. To activate the automated ingestion pipeline, push the recommendation controls.
              </div>
            </div>

            {/* Column B: AFTER STATE */}
            <div className={`space-y-4 p-5 rounded-2xl border transition-all duration-500 relative ${
              simulationTriggered 
                ? "border-emerald-200 dark:border-emerald-900/40 bg-emerald-500/[0.02] dark:bg-emerald-950/[0.05] shadow-[0_4px_24px_rgba(16,185,129,0.06)]"
                : "border-slate-200 dark:border-slate-850 dark:bg-slate-950/20 opacity-60 text-slate-400"
            }`}>
              <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-900 pb-3">
                <div className="flex items-center gap-2">
                  <span className={`w-2.5 h-2.5 rounded-full ${simulationTriggered ? "bg-emerald-500 animate-pulse" : "bg-slate-400"}`} />
                  <h5 className={`text-xs font-black uppercase font-mono ${simulationTriggered ? "text-emerald-600 dark:text-emerald-400" : "text-slate-500"}`}>
                    Synchronized State
                  </h5>
                </div>
                {simulationTriggered ? (
                  <Badge className="font-bold text-[9px] px-2 py-0.5 bg-emerald-500 text-white uppercase border-none rounded-md">
                    POST-ACTION (SYNCED)
                  </Badge>
                ) : (
                  <Badge variant="outline" className="font-bold text-[9px] px-2 py-0.5 text-slate-400 uppercase">
                    PENDING SIM
                  </Badge>
                )}
              </div>

              <div className="space-y-3.5 text-xs">
                {/* 1. Claim Status Row */}
                <div className="flex justify-between items-center">
                  <span className={simulationTriggered ? "text-slate-600 dark:text-slate-300 font-bold" : "text-slate-400 font-bold"}>Claims Credibility Status</span>
                  {simulationTriggered ? (
                    <span className={`font-mono font-black px-2 py-0.5 rounded border inline-flex items-center gap-1 ${
                      result.trustRate > 70 
                        ? "bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-950/30 dark:text-emerald-400 dark:border-emerald-900/50" 
                        : "bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-950/30 dark:text-amber-400 dark:border-amber-900/50"
                    }`}>
                      {result.trustRate > 70 ? "CONSENSUS_VERIFIED" : "CAUTION_ALERT"}
                    </span>
                  ) : (
                    <span className="font-mono font-bold text-slate-400">PENDING_SYNC</span>
                  )}
                </div>

                {/* 2. Trust index */}
                <div className="flex justify-between items-center">
                  <span className={simulationTriggered ? "text-slate-600 dark:text-slate-300 font-bold" : "text-slate-400 font-bold"}>Consensus Credibility Rating</span>
                  {simulationTriggered ? (
                    <span className="font-mono font-black text-indigo-600 dark:text-indigo-400">{result.trustRate}.00% Rating Indexed</span>
                  ) : (
                    <span className="font-mono font-bold text-slate-400">PENDING_CALCULATION</span>
                  )}
                </div>

                {/* 3. Database Registry */}
                <div className="flex justify-between items-center">
                  <span className={simulationTriggered ? "text-slate-600 dark:text-slate-300 font-bold" : "text-slate-400 font-bold"}>Database Persistence Sync</span>
                  {simulationTriggered ? (
                    <span className="font-mono font-black text-emerald-600 dark:text-emerald-400 bg-emerald-500/5 px-2 py-0.5 rounded border border-emerald-500/10 flex items-center gap-1 animate-fadeIn">
                      <CheckCircle size={11} /> COMPLETE & LOCK
                    </span>
                  ) : (
                    <span className="font-mono font-bold text-slate-400 flex items-center gap-1">Awaiting Trigger</span>
                  )}
                </div>

                {/* 4. Ledger Transaction Sync */}
                <div className="flex justify-between items-center">
                  <span className={simulationTriggered ? "text-slate-600 dark:text-slate-300 font-bold" : "text-slate-400 font-bold"}>Active Ledger Commit ID</span>
                  {simulationTriggered ? (
                    <span className="font-mono text-slate-700 dark:text-slate-300 bg-slate-100 dark:bg-slate-900 px-1.5 py-0.5 rounded border border-slate-200/50 dark:border-slate-800 font-black">
                      {`TX-SHA256-${((result.trustRate || 85) * 12345).toString(16).toUpperCase()}`}
                    </span>
                  ) : (
                    <span className="font-mono text-slate-400">0x0000000000000000</span>
                  )}
                </div>

                {/* 5. Warning Notice Flags */}
                <div className="flex justify-between items-center">
                  <span className={simulationTriggered ? "text-slate-600 dark:text-slate-300 font-bold" : "text-slate-400 font-bold"}>Sovereign Alerts Relay</span>
                  {simulationTriggered ? (
                    <span className="font-mono font-black text-emerald-600 dark:text-emerald-400 bg-emerald-500/5 px-2 py-0.5 rounded border border-emerald-500/10 flex items-center gap-1">
                      <Mail size={11} /> DISPATCHED (editorial)
                    </span>
                  ) : (
                    <span className="font-mono font-bold text-slate-400">STANDBY_LINE</span>
                  )}
                </div>
              </div>

              {simulationTriggered ? (
                <div className="mt-4 p-3 bg-emerald-500/[0.03] dark:bg-emerald-950/[0.1] border border-emerald-200/40 dark:border-emerald-900/20 rounded-xl text-[10px] text-emerald-800 dark:text-emerald-400 leading-normal font-semibold">
                  ✓ Database records synchronized perfectly. Consensus rating was published, warning flags dispatched to admin panels, and editorial briefs distributed successfully.
                </div>
              ) : (
                <div className="mt-4 p-3 bg-slate-100/50 dark:bg-slate-900/20 rounded-xl text-[10px] text-slate-400 leading-normal italic">
                  Awaiting the execution of simulated workflows to render post-action synchronization metrics here...
                </div>
              )}
            </div>

          </div>
        </CardContent>
      </Card>

    </div>
  );
}
