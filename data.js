/* Conversational Finance BI Agent — Demo Data */
window.DASHBOARD_DATA = {
  meta: {
    title: 'Conversational Finance BI',
    subtitle: 'Finance Analytics · Natural Language',
    period: 'FY 2026 · Period 4',
    version: '1.0.0',
    regions: ['Global', 'North America', 'EMEA', 'Asia Pacific', 'Latin America']
  },
  theme: {
    accent: '#FF7EB6',
    accentSoft: '#fdeef6',
    logo: 'BI'
  },

  // ===================================================================
  // TAB 1: PROCESS FLOW
  // ===================================================================
  processFlow: {
    title: 'Conversational Finance BI — Query-to-Insight Flow',
    subtitle: 'CFO-office users ask questions in natural language. Agents disambiguate, translate to governed semantic queries, execute, narrate, and cite.',
    phases: ['Understand', 'Ground', 'Execute', 'Narrate & Cite'],
    steps: [
      { phase: 'Understand', name: 'Intent Parser', desc: 'Parse the question — metric, dimension, time grain, comparison, persona', systems: ['LLM'], ai: true },
      { phase: 'Understand', name: 'Disambiguation', desc: 'Clarify ambiguous terms (gross vs net margin, constant vs actual FX) with the user', systems: ['LLM', 'UI'], ai: true },
      { phase: 'Ground', name: 'Semantic Lookup', desc: 'Resolve to certified metrics in the finance semantic layer; reject uncertified terms', systems: ['Semantic Layer'], ai: true },
      { phase: 'Ground', name: 'Access Check', desc: 'Apply row/column-level security by legal entity, cost center, and data classification', systems: ['IAM', 'Governance'] },
      { phase: 'Ground', name: 'SQL / MDX Synthesis', desc: 'Generate parameterized query against warehouse, OLAP cube, or OneStream', systems: ['Snowflake', 'OneStream'], ai: true },
      { phase: 'Execute', name: 'Query Execution', desc: 'Run the governed query with cost and runtime guardrails', systems: ['Snowflake'] },
      { phase: 'Execute', name: 'Result Reasoner', desc: 'Surface material drivers and outliers within the result set', systems: ['LLM', 'Stats'], ai: true },
      { phase: 'Narrate & Cite', name: 'Narrative Generation', desc: 'Compose a concise natural-language answer with numeric callouts', systems: ['LLM'], ai: true },
      { phase: 'Narrate & Cite', name: 'Chart Suggestion', desc: 'Pick the best chart type for the answer and render a preview', systems: ['VizAgent'], ai: true },
      { phase: 'Narrate & Cite', name: 'Source Citation', desc: 'Cite exact metric IDs, filters, entity scope, and snapshot timestamp', systems: ['Semantic Layer', 'Audit'] }
    ]
  },

  // ===================================================================
  // TAB 2: ANALYSIS
  // ===================================================================
  analysis: {
    kpis: [
      { label: 'Questions / Week', value: '14,820', delta: '▲ 18.4% vs prior wk', trend: 'up' },
      { label: 'Answered w/o Analyst', value: '88.7%', delta: '▲ 12.6 pts YTD', trend: 'up' },
      { label: 'Avg Time to Answer', value: '8.4s', delta: '▼ 3.1s YoY', trend: 'up' },
      { label: 'Certified-Metric Usage', value: '96.2%', delta: '▲ 4.8 pts YoY', trend: 'up' }
    ],
    table: {
      title: 'Top Questions This Week',
      subtitle: 'By volume. Click a row to replay the answer with full citation trail.',
      columns: [
        { key: 'question', label: 'Question' },
        { key: 'persona', label: 'Persona' },
        { key: 'asks', label: 'Asks', kind: 'num' },
        { key: 'avgSec', label: 'Avg sec', kind: 'num' },
        { key: 'certified', label: 'Certified %', kind: 'num' },
        { key: 'satisfaction', label: 'CSAT' },
        { key: 'status', label: 'Status', kind: 'pill', pillClassKey: 'statusClass' }
      ],
      rows: [
        { question: 'What is revenue vs plan by segment QTD?', persona: 'CFO / FP&A', asks: '1,820', avgSec: '6.2', certified: '100%', satisfaction: '★ 4.8', status: 'Healthy', statusClass: 'good' },
        { question: 'Show me headcount by cost center vs budget', persona: 'HR Finance', asks: '1,410', avgSec: '7.1', certified: '100%', satisfaction: '★ 4.7', status: 'Healthy', statusClass: 'good' },
        { question: 'EBITDA bridge Q1 actuals vs forecast', persona: 'CFO / FP&A', asks: '1,240', avgSec: '9.4', certified: '98%', satisfaction: '★ 4.6', status: 'Healthy', statusClass: 'good' },
        { question: 'Top 10 projects over budget this quarter', persona: 'Business Finance', asks: '980', avgSec: '8.8', certified: '96%', satisfaction: '★ 4.5', status: 'Healthy', statusClass: 'good' },
        { question: 'Gross margin by product family YoY', persona: 'Commercial Finance', asks: '740', avgSec: '11.2', certified: '94%', satisfaction: '★ 4.3', status: 'Watch', statusClass: 'warn' },
        { question: 'Working capital days vs LY (DSO/DPO/DIO)', persona: 'Treasury', asks: '610', avgSec: '7.6', certified: '100%', satisfaction: '★ 4.7', status: 'Healthy', statusClass: 'good' },
        { question: 'Customer concentration top 20 risk', persona: 'CFO / Credit', asks: '420', avgSec: '10.1', certified: '92%', satisfaction: '★ 4.2', status: 'Watch', statusClass: 'warn' },
        { question: 'Constant-currency revenue growth by region', persona: 'CFO / IR', asks: '380', avgSec: '6.8', certified: '100%', satisfaction: '★ 4.8', status: 'Healthy', statusClass: 'good' }
      ]
    },
    barChart: {
      title: 'Ask Volume by Persona',
      subtitle: 'Last 7 days',
      data: [
        { label: 'FP&A Analyst', value: 4820, valueLabel: '4.8k' },
        { label: 'Business Finance', value: 3140, valueLabel: '3.1k' },
        { label: 'Commercial Finance', value: 2210, valueLabel: '2.2k' },
        { label: 'CFO / Exec', value: 1680, valueLabel: '1.7k' },
        { label: 'Treasury', value: 1280, valueLabel: '1.3k' },
        { label: 'Accounting / Controller', value: 920, valueLabel: '0.9k' },
        { label: 'Tax', value: 470, valueLabel: '0.5k' }
      ]
    },
    donut: {
      title: 'Question Resolution',
      subtitle: 'Of 14,820 questions this week',
      data: [
        { label: 'Answered directly', value: 10480, valueLabel: '10,480', color: '#FF7EB6' },
        { label: 'Clarified then answered', value: 2670, valueLabel: '2,670', color: '#0F62FE' },
        { label: 'Suggested dashboard', value: 940, valueLabel: '940', color: '#7C3AED' },
        { label: 'Escalated to analyst', value: 420, valueLabel: '420', color: '#F96167' },
        { label: 'Blocked — no certified metric', value: 210, valueLabel: '210', color: '#F7B500' },
        { label: 'Abandoned', value: 100, valueLabel: '100', color: '#8A8FA3' }
      ]
    }
  },

  // ===================================================================
  // TAB 3: AGENT INSIGHT
  // ===================================================================
  agentInsight: {
    title: 'Agent Insight',
    subtitle: 'AI-generated findings, explanations, and recommended actions from the conversational BI agents.',
    stats: [
      { label: 'Insights This Week', value: '62', color: 'var(--accent)' },
      { label: 'Requiring Action', value: '15', color: 'var(--alert)' },
      { label: 'Auto-Resolved', value: '41', color: 'var(--success)' },
      { label: 'Avg Confidence', value: '90%', color: 'var(--accent)' }
    ],
    insights: [
      {
        title: 'Ambiguous metric — "margin" resolves 4 ways',
        subject: '128 asks this week hit disambiguation prompt for "margin"',
        priority: 'High',
        priorityClass: 'bad',
        agent: 'Semantic Layer Agent',
        timestamp: '3 min ago',
        body: '"Margin" in the finance semantic layer maps to gross_margin, operating_margin, contribution_margin, and ebitda_margin. 128 users this week hit the clarification prompt. Recommend promoting gross_margin as the default and adding persona-aware defaults (Commercial → gross, CFO → operating).',
        confidence: 92
      },
      {
        title: 'New high-frequency question — not backed by dashboard',
        subject: '"Cash runway at current burn" asked 340 times',
        priority: 'Medium',
        priorityClass: 'warn',
        agent: 'Demand Signal Agent',
        timestamp: '28 min ago',
        body: 'The question "How many months of cash runway at current burn?" was asked 340 times across 84 distinct users in the last 7 days, with no existing dashboard. Auto-drafted a cash-runway widget with certified components (cash_and_equivalents, opex_monthly_avg, capex_commitments). Recommend Treasury review and publish.',
        confidence: 89
      },
      {
        title: 'Access-policy mismatch — 42 queries blocked incorrectly',
        subject: '"Revenue by customer" blocked for commercial finance group',
        priority: 'High',
        priorityClass: 'bad',
        agent: 'Access Governor',
        timestamp: '52 min ago',
        body: 'The commercial_finance_analyst role should have read access to revenue_by_customer per the Mar 12 data-contract update, but the policy still references the retired role customer_analyst. 42 legitimate asks blocked this week. Recommend policy patch and replay of blocked queries.',
        confidence: 97
      },
      {
        title: 'Cost signal — 3 questions drive 38% of warehouse spend',
        subject: 'Caching the top 3 asks would save ~$18K / month',
        priority: 'Medium',
        priorityClass: 'warn',
        agent: 'Query Optimizer',
        timestamp: '3 hr ago',
        body: '3 questions — revenue-vs-plan-by-segment, headcount-by-cost-center, EBITDA-bridge — run 400+ times/day each and hit the same base facts. Adding a 15-min materialized cache reduces warehouse spend by ~$18,200/month with no accuracy impact. Recommend approve and deploy.',
        confidence: 95
      },
      {
        title: 'Hallucination guard triggered — 9 answers suppressed',
        subject: 'Low-confidence numeric claims blocked from display',
        priority: 'Low',
        priorityClass: 'neutral',
        agent: 'Accuracy Sentinel',
        timestamp: '8 hr ago',
        body: 'Accuracy Sentinel blocked 9 answers where the narrative claimed a precise figure that did not reconcile to the underlying result set (e.g., narrative said "up 14.2%" when rounded result was 14.7%). Users received a "show chart" fallback. No hallucinations reached end users this week.',
        confidence: 82
      },
      {
        title: 'Schema drift — Finance warehouse table added 3 columns',
        subject: 'gl_journals added fx_rate_source, posting_tz, origin_system',
        priority: 'Medium',
        priorityClass: 'warn',
        agent: 'Schema Monitor',
        timestamp: '1 day ago',
        body: 'The warehouse table finance.gl_journals added 3 new columns on Apr 14. Semantic layer does not yet surface them. If exposed, they enable more precise FX and timezone-aware questions. Recommend: map fx_rate_source to certified dimension fx_method within 1 sprint.',
        confidence: 88
      }
    ]
  },

  // ===================================================================
  // TAB 4: AGENTS
  // ===================================================================
  agents: {
    title: 'Agentic Orchestration',
    subtitle: 'Specialized agents translate natural-language finance questions into governed queries, execute them, and narrate results with full citation trails.',
    roster: [
      { id: 'orch', name: 'Orchestrator', phase: 'Control', role: 'Coordinates the conversational BI mesh, manages session state, and routes follow-ups.', tools: ['Workflow', 'Session State'], color: '#7c3aed', simAction: 'initializing BI agent mesh...' },
      { id: 'intent', name: 'Intent Parser', phase: 'Understand', role: 'Extracts metric, dimension, time grain, comparison, and persona from the question.', tools: ['LLM'], color: '#FF7EB6', simAction: 'parsing intent from 48 asks...' },
      { id: 'clarify', name: 'Disambiguator', phase: 'Understand', role: 'Resolves ambiguous terms with the user before spending compute.', tools: ['LLM', 'UI'], color: '#FF7EB6', simAction: 'clarifying ambiguous terms...' },
      { id: 'semantic', name: 'Semantic Layer Agent', phase: 'Ground', role: 'Resolves natural-language terms to certified metrics and dimensions.', tools: ['Semantic Layer'], color: '#00875a', simAction: 'resolving to certified metrics...' },
      { id: 'access', name: 'Access Governor', phase: 'Ground', role: 'Applies row/column-level security and data-classification policy.', tools: ['IAM', 'Governance'], color: '#00875a', simAction: 'checking row/col security...' },
      { id: 'sql', name: 'SQL Synthesizer', phase: 'Ground', role: 'Generates parameterized SQL/MDX with cost and runtime guardrails.', tools: ['LLM', 'Optimizer'], color: '#00875a', simAction: 'synthesizing governed SQL...' },
      { id: 'exec', name: 'Query Executor', phase: 'Execute', role: 'Runs the query with cost caps and returns the result set.', tools: ['Snowflake', 'OneStream'], color: '#b45309', simAction: 'executing queries on warehouse...' },
      { id: 'reason', name: 'Result Reasoner', phase: 'Execute', role: 'Finds drivers, outliers, and material deltas inside the result set.', tools: ['Stats', 'LLM'], color: '#b45309', simAction: 'reasoning over result sets...' },
      { id: 'narrate', name: 'Narrator', phase: 'Narrate', role: 'Composes a concise natural-language answer with numeric callouts.', tools: ['LLM'], color: '#FF7EB6', simAction: 'narrating answers with citations...' },
      { id: 'viz', name: 'Viz Agent', phase: 'Narrate', role: 'Selects the best chart type for the answer and renders a preview.', tools: ['Viz Library'], color: '#FF7EB6', simAction: 'rendering chart previews...' },
      { id: 'sentinel', name: 'Accuracy Sentinel', phase: 'Narrate', role: 'Cross-checks narrative claims against underlying result set to block hallucinations.', tools: ['Reconciler'], color: '#c0392b', simAction: 'cross-checking narrative vs data...' }
    ],
    edges: [
      ['orch', 'intent'],
      ['intent', 'clarify'],
      ['clarify', 'semantic'],
      ['semantic', 'access'],
      ['access', 'sql'],
      ['sql', 'exec'],
      ['exec', 'reason'],
      ['reason', 'narrate'],
      ['narrate', 'viz'],
      ['narrate', 'sentinel'],
      ['viz', 'sentinel']
    ]
  }
};
