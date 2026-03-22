import { NextRequest, NextResponse } from "next/server";
import OpenAI from "openai";

export async function POST(req: NextRequest) {
  const client = new OpenAI({
    baseURL: "https://api.deepseek.com/v1",
    apiKey: process.env.DEEPSEEK_API_KEY,
  });

  try {
    const { dealOutcome, product, competitor, dealValue, lossReason, winReason, salesStage, salesRep } = await req.json();

    const prompt = `You are an expert revenue operations analyst and sales strategist. Generate a comprehensive win/loss analysis report for the following deal:

**Deal Outcome:** ${dealOutcome || "Loss"}
**Product / Solution:** ${product || "Enterprise workflow automation platform"}
**Competitor (if lost) / Alternative Chosen:** ${competitor || "Competitor X (incumbent vendor)"}
**Deal Value:** ${dealValue || "$120,000 ARR"}
**Sales Stage Lost/Won:** ${salesStage || "Final stage / contract negotiation"}
**Sales Rep:** ${salesRep || "Account Executive: Sarah Chen"}
**Reason for Loss (if applicable):** ${lossReason || "Price too high vs. incumbent; competitor had 3-year existing relationship; no executive sponsor"}
**Reason for Win (if applicable):** ${winReason || "Strong champion in engineering; unique AI feature no competitor had; smooth implementation reputation"}

Generate a complete win/loss analysis with ALL of the following sections:

## 1. Deal Summary
Provide a clear, factual summary:
- Outcome: Won / Lost
- Company type: [fictional but realistic]
- Deal size: [value]
- Sales stage reached: [stage]
- Time in sales cycle: [estimate based on stage]
- Primary competitor (if applicable)
- Sales rep handling deal
- Key stakeholder names (fictional but realistic)

## 2. Deal Timeline
Create a chronological deal progression:
- Date: Stage reached
- Key meetings and activities
- Stakeholder changes (champion departure, new decision-maker added)
- Competitive moves (competitor discount, demo, etc.)
- Any red flags or warning signs

## 3. Win Analysis (if won) / Loss Analysis (if lost)
Provide a detailed breakdown:

### Loss Factors (for lost deals):
- Root cause #1: [Category: Price/Product/Competition/Timing/Champion/Other] — [Specific evidence from the deal]
- Root cause #2: [Category: ...] — [Specific evidence]
- Root cause #3: [Category: ...] — [Specific evidence]
- Was this deal preventable? [Yes/No — with rationale]
- At what point could this loss have been avoided?
- What was the #1 thing that, if done differently, could have changed the outcome?

### Win Factors (for won deals):
- What specifically drove this win? (3 factors with evidence)
- Which sales motions, behaviors, or tactics were most effective?
- What made the champion advocate successfully?
- What competitive advantage was decisive?

## 4. Competitive Analysis
- Win/loss against this competitor historically: [trend, win rate]
- What does this competitor do well that we should acknowledge?
- Where are they vulnerable?
- Specific competitive playbook adjustments recommended based on this deal

## 5. Sales Rep Performance Assessment
Evaluate the rep's performance across:
- Discovery quality (did they uncover enough?)
- Champion development (did they build a strong internal advocate?)
- Stakeholder coverage (did they reach all key decision-makers?)
- Competitive positioning (did they proactively counter the competitor?)
- Process execution (did they follow the sales methodology?)
- Forecasting accuracy (was this accurately called?)
Score each: Strong / Adequate / Needs Improvement with specific evidence

## 6. Process & Methodology Gaps
Based on this deal, identify:
- What in our current sales process worked well?
- What broke down? (Discovery, qualification, demo, proposal, negotiation, etc.)
- Specific process changes recommended

## 7. Coaching Recommendations
Based on the analysis, provide specific coaching for this rep and broader team:
- For this rep: [2-3 specific actionable recommendations]
- For the team overall: [2-3 systemic changes or learnings]

## 8. Competitive Intelligence Insights
- What did we learn about this competitor from this deal?
- Did the competitor make any unusual moves? (pricing, messaging, bundling)
- Any product gaps this deal revealed vs. competitor?
- Any pricing strategy lessons?

## 9. Action Items & Account Plan
If the deal was lost: Should we re-engage? (Yes/No — with rationale)
- Re-engagement strategy: [if yes]
- Timeline for re-approach
- What would need to change for us to win?

If the deal was won:
- Post-sale handoff plan
- Key risks to monitor
- Expansion opportunities identified

## 10. Key Learnings Summary
Write 3 bullet-point takeaways:
1. [The single most important learning from this deal]
2. [A systemic insight that applies beyond this specific deal]
3. [One action item for sales leadership based on this analysis]

Format as a detailed, honest, and actionable win/loss report. No sugarcoating — the value of this analysis is in the truth.`;

    const completion = await client.chat.completions.create({
      model: "deepseek-chat",
      messages: [
        {
          role: "system",
          content:
            "You are a senior revenue operations analyst who has conducted hundreds of win/loss interviews and post-mortems for high-growth SaaS companies. You write analysis that is brutally honest, deeply insightful, and drives real behavior change.",
        },
        { role: "user", content: prompt },
      ],
      temperature: 0.7,
      max_tokens: 5000,
    });

    const result = completion.choices[0]?.message?.content || "No response generated.";
    return NextResponse.json({ result });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
