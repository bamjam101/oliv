import type { ReasoningStep } from './types';

interface AIResponse {
  reasoning: ReasoningStep[];
  answer: string;
}

// Simulate AI responses based on question patterns
export function generateAIResponse(question: string): Promise<AIResponse> {
  const questionLower = question.toLowerCase();

  // Risk deals question
  if (questionLower.includes('risk') || questionLower.includes('slipping')) {
    return simulateResponse({
      reasoning: [
        { step: 1, title: 'Analyzing deal pipeline', content: 'Scanning 5 active deals for risk signals...', status: 'pending' },
        { step: 2, title: 'Evaluating MEDDIC scores', content: 'Cross-referencing qualification gaps with close dates...', status: 'pending' },
        { step: 3, title: 'Checking forecast accuracy', content: 'Comparing rep forecasts vs AI probability predictions...', status: 'pending' },
        { step: 4, title: 'Synthesizing insights', content: 'Generating risk assessment summary...', status: 'pending' },
      ],
      answer: `## At-Risk Deals This Quarter

Based on my analysis of MEDDIC scores, forecast gaps, and deal progression, I've identified **2 deals** that require immediate attention:

### 1. Marketing Automation (BrandBuilders LLC)
- **MEDDIC Score:** 22% (Critical)
- **Close Date:** April 15, 2025
- **Primary Risks:**
  - No economic buyer identified
  - Decision process completely unknown
  - Only influencer-level contact engaged

**Recommended Actions:**
- Request executive sponsor introduction
- Map decision-making committee before next call
- Qualify budget authority urgently

### 2. Analytics Platform Deal (DataDriven Co)
- **MEDDIC Score:** 45% (High Risk)
- **Close Date:** March 30, 2025
- **Primary Risks:**
  - Economic buyer not identified
  - Decision process unknown
  - Metrics not quantified

**Recommended Actions:**
- Focus next call on understanding budget ownership
- Document specific ROI targets
- Identify all stakeholders in buying committee

### Summary
Both deals are missing critical MEDDIC elements. Without economic buyer identification and decision process clarity, these deals have a high probability of slipping or being lost.`,
    });
  }

  // MEDDIC gaps question
  if (questionLower.includes('meddic') && questionLower.includes('gap')) {
    return simulateResponse({
      reasoning: [
        { step: 1, title: 'Aggregating MEDDIC data', content: 'Collecting scores across all active deals...', status: 'pending' },
        { step: 2, title: 'Identifying patterns', content: 'Analyzing which MEDDIC elements have lowest scores...', status: 'pending' },
        { step: 3, title: 'Generating recommendations', content: 'Creating actionable improvement plan...', status: 'pending' },
      ],
      answer: `## Common MEDDIC Qualification Gaps

After analyzing all 5 active deals, here are the most common qualification gaps:

### Weakest Elements (Avg Scores)

| Element | Avg Score | Deals Affected |
|---------|-----------|----------------|
| **Decision Process** | 43% | 4 deals |
| **Economic Buyer** | 45% | 3 deals |
| **Decision Criteria** | 63% | 2 deals |

### Key Observations

1. **Decision Process is the #1 Gap**
   - 4 out of 5 deals have incomplete process mapping
   - Timeline uncertainty is the biggest risk factor
   - Only 1 deal has full stakeholder visibility

2. **Economic Buyer Identification**
   - 2 deals have no EB identified at all
   - 1 deal has EB identified but low engagement
   - Budget authority often unclear even when contact is known

3. **Strong Areas**
   - Pain identification is strong (avg 74%)
   - Champion identification improving (avg 64%)

### Recommended Focus Areas

1. Add decision process discovery questions to every call
2. Implement multi-threading strategy earlier in deals
3. Request org chart in discovery phase
4. Validate budget authority directly with EB`,
    });
  }

  // Forecast gap question
  if (questionLower.includes('forecast') && questionLower.includes('gap')) {
    return simulateResponse({
      reasoning: [
        { step: 1, title: 'Comparing probabilities', content: 'Calculating rep vs AI forecast differences...', status: 'pending' },
        { step: 2, title: 'Analyzing discrepancies', content: 'Identifying deals with significant gaps...', status: 'pending' },
        { step: 3, title: 'Root cause analysis', content: 'Determining reasons for optimism bias...', status: 'pending' },
      ],
      answer: `## Deals with Largest Forecast Gaps

I've identified deals where rep probability significantly differs from AI-calculated probability:

### Deals with Optimism Bias (Rep > AI)

| Deal | Rep Forecast | AI Probability | Gap |
|------|-------------|----------------|-----|
| **TechCorp CRM Migration** | 70% | 52% | +18% |
| **Analytics Platform** | 40% | 35% | +5% |

### Root Causes Identified

**TechCorp CRM Migration (+18% gap)**
- Decision process only 45% complete
- Economic buyer engagement is medium, not high
- Security audit outcome uncertain
- AI detects stalled momentum in last 2 weeks

**Analytics Platform (+5% gap)**
- Early stage with minimal qualification
- No decision timeline established
- Single contact engagement

### Deals with AI Optimism (AI > Rep)

| Deal | Rep Forecast | AI Probability | Gap |
|------|-------------|----------------|-----|
| **Sales Enablement Suite** | 85% | 88% | -3% |

**Analysis:** This deal is well-qualified with strong MEDDIC scores (92%). The AI sees slightly higher probability due to consistent stakeholder engagement and clear decision timeline.

### Recommendations
1. Review TechCorp qualification gaps with Sarah Chen
2. Implement progress checkpoints for stalled deals
3. Consider adjusting forecast based on AI signals`,
    });
  }

  // Coaching question
  if (questionLower.includes('coaching')) {
    return simulateResponse({
      reasoning: [
        { step: 1, title: 'Reviewing meeting transcripts', content: 'Analyzing recent call patterns and techniques...', status: 'pending' },
        { step: 2, title: 'Identifying skill gaps', content: 'Comparing against best practices...', status: 'pending' },
        { step: 3, title: 'Creating coaching plan', content: 'Generating personalized recommendations...', status: 'pending' },
      ],
      answer: `## Coaching Opportunities from Recent Meetings

Based on analysis of 5 recent meetings, I've identified these coaching opportunities:

### James Wilson - Areas for Development

**1. Discovery Depth**
- Initial calls lacking follow-up probing questions
- Pain identification stays surface-level
- Opportunity: Practice "5 Whys" technique

**2. Multi-threading**
- DataDriven deal has only 1 contact after 3 weeks
- Not asking for stakeholder introductions
- Opportunity: Role-play executive introduction requests

### Sarah Chen - Strengths to Replicate

**Best Practices Observed:**
- Excellent at quantifying pain (TechCorp: $180k/year)
- Strong champion development
- Effective at uncovering decision criteria

**Share These Techniques:**
- ROI calculation approach from TechCorp call
- Champion coaching methodology from GrowthForce

### Team-Wide Opportunities

1. **Decision Process Discovery**
   - Only 1 rep consistently maps full buying committee
   - Create standard discovery questions for process mapping

2. **Economic Buyer Engagement**
   - Teams averaging 2.3 calls before EB conversation
   - Target: EB introduction by call 2`,
    });
  }

  // Pipeline health question
  if (questionLower.includes('pipeline') && questionLower.includes('health')) {
    return simulateResponse({
      reasoning: [
        { step: 1, title: 'Calculating stage metrics', content: 'Aggregating deals by pipeline stage...', status: 'pending' },
        { step: 2, title: 'Analyzing conversion rates', content: 'Comparing against historical benchmarks...', status: 'pending' },
        { step: 3, title: 'Assessing overall health', content: 'Generating pipeline summary...', status: 'pending' },
      ],
      answer: `## Pipeline Health by Stage

### Current Pipeline Distribution

| Stage | Deals | Value | Avg MEDDIC |
|-------|-------|-------|------------|
| Qualification | 1 | $95k | 22% |
| Discovery | 1 | $125k | 45% |
| Demo | 1 | $175k | 63% |
| Proposal | 1 | $450k | 71% |
| Negotiation | 1 | $280k | 92% |

### Health Assessment

**Overall Pipeline:** $1.125M across 5 deals

**Strong Indicators:**
- Negotiation stage deal (GrowthForce) on track to close
- Good coverage in proposal stage
- Total weighted pipeline: ~$650k

**Concerns:**
- Early stage deals have low MEDDIC scores
- Only 2 deals above 70% qualification
- Heavy reliance on 2 large deals

### Pipeline Velocity
- Average deal cycle: 78 days
- Deals in stage >30 days: 2
- Stalled deals risk: Medium

### Recommendations
1. Focus qualification efforts on early-stage deals
2. Add 2-3 new opportunities to balance risk
3. Accelerate DataDriven discovery phase`,
    });
  }

  // Economic buyer question
  if (questionLower.includes('economic buyer') || (questionLower.includes('missing') && questionLower.includes('buyer'))) {
    return simulateResponse({
      reasoning: [
        { step: 1, title: 'Scanning MEDDIC data', content: 'Checking economic buyer field across deals...', status: 'pending' },
        { step: 2, title: 'Analyzing engagement', content: 'Evaluating EB interaction quality...', status: 'pending' },
        { step: 3, title: 'Prioritizing actions', content: 'Creating outreach recommendations...', status: 'pending' },
      ],
      answer: `## Deals Missing Economic Buyer

### Critical: No EB Identified (2 deals)

**1. Analytics Platform Deal (DataDriven Co)**
- Deal Size: $125,000
- Close Date: March 30, 2025
- Current Contact: Amanda Foster (Head of Analytics)
- Risk: High - Cannot validate budget or timeline

**2. Marketing Automation (BrandBuilders LLC)**
- Deal Size: $95,000
- Close Date: April 15, 2025
- Current Contact: Emily Chen (Marketing Manager)
- Risk: Critical - Only influencer-level contact

### Partial: EB Identified but Low Engagement (1 deal)

**Customer Success Platform (ServiceFirst Corp)**
- EB: Rachel Wong (CFO)
- Engagement: Low - No direct conversation yet
- Champion: David Martinez committed to introduction
- Action: Follow up on CFO introduction this week

### Recommendations by Priority

1. **BrandBuilders** - Request Marketing VP or CMO meeting
2. **DataDriven** - Ask Amanda who owns budget decisions
3. **ServiceFirst** - Confirm CFO meeting scheduled

### Discovery Questions to Add
- "Who ultimately signs off on investments like this?"
- "What's the budget approval process?"
- "Who else should we include in our next discussion?"`,
    });
  }

  // Default response
  return simulateResponse({
    reasoning: [
      { step: 1, title: 'Understanding question', content: 'Parsing your request...', status: 'pending' },
      { step: 2, title: 'Gathering data', content: 'Collecting relevant deal and meeting data...', status: 'pending' },
      { step: 3, title: 'Generating response', content: 'Synthesizing insights...', status: 'pending' },
    ],
    answer: `I can help you analyze your pipeline and deals. Here are some things I can help with:

- **Deal Risk Analysis** - Identify deals at risk of slipping
- **MEDDIC Scoring** - Find qualification gaps
- **Forecast Accuracy** - Compare rep vs AI predictions
- **Coaching Insights** - Review meeting performance
- **Pipeline Health** - Stage-by-stage analysis

Try asking a specific question like:
- "Which deals are at risk?"
- "What are the common MEDDIC gaps?"
- "Which deals have the largest forecast gap?"`,
  });
}

function simulateResponse(response: AIResponse): Promise<AIResponse> {
  return new Promise((resolve) => {
    // Simulate processing time
    setTimeout(() => resolve(response), 500);
  });
}
