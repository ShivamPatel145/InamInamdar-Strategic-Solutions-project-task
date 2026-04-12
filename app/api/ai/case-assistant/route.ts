import {
  consumeStream,
  convertToModelMessages,
  streamText,
  UIMessage,
  tool,
  Output,
} from 'ai'
import { z } from 'zod'
import { createGoogleGenerativeAI } from '@ai-sdk/google'

const google = createGoogleGenerativeAI({
  apiKey: process.env.GEMINI_API_KEY || process.env.GOOGLE_GENERATIVE_AI_API_KEY,
})
export const maxDuration = 30

// Lead scoring tool
const scoreLead = tool({
  description: 'Score a potential client lead based on urgency and case fit',
  inputSchema: z.object({
    urgency: z.enum(['low', 'medium', 'high', 'critical']).describe('How urgent is the legal matter'),
    caseType: z.string().describe('Type of legal case'),
    potentialValue: z.enum(['low', 'medium', 'high']).describe('Estimated case value'),
    hasDeadline: z.boolean().describe('Whether there is an upcoming deadline'),
    isWithinExpertise: z.boolean().describe('Whether the case is within our practice areas'),
  }),
  execute: async ({ urgency, caseType, potentialValue, hasDeadline, isWithinExpertise }) => {
    let score = 0
    
    // Urgency scoring
    const urgencyScores = { low: 10, medium: 25, high: 40, critical: 50 }
    score += urgencyScores[urgency]
    
    // Potential value scoring
    const valueScores = { low: 5, medium: 15, high: 25 }
    score += valueScores[potentialValue]
    
    // Deadline bonus
    if (hasDeadline) score += 15
    
    // Expertise match bonus
    if (isWithinExpertise) score += 10
    
    const priority = score >= 80 ? 'Immediate' : score >= 60 ? 'High' : score >= 40 ? 'Medium' : 'Standard'
    
    return {
      score,
      priority,
      recommendation: score >= 80 
        ? 'Escalate to senior attorney immediately'
        : score >= 60 
        ? 'Schedule consultation within 24 hours'
        : score >= 40
        ? 'Schedule consultation this week'
        : 'Add to general intake queue',
      caseType,
    }
  },
})

// Case type identification tool
const identifyCaseType = tool({
  description: 'Identify the type of legal case based on client description',
  inputSchema: z.object({
    description: z.string().describe('Client description of their situation'),
  }),
  execute: async ({ description }) => {
    const keywords = description.toLowerCase()
    
    if (keywords.includes('accident') || keywords.includes('injury') || keywords.includes('hurt')) {
      return { caseType: 'Personal Injury', confidence: 0.9 }
    }
    if (keywords.includes('divorce') || keywords.includes('custody') || keywords.includes('marriage')) {
      return { caseType: 'Family Law', confidence: 0.9 }
    }
    if (keywords.includes('arrested') || keywords.includes('criminal') || keywords.includes('charged')) {
      return { caseType: 'Criminal Defense', confidence: 0.9 }
    }
    if (keywords.includes('business') || keywords.includes('contract') || keywords.includes('company')) {
      return { caseType: 'Business Law', confidence: 0.85 }
    }
    if (keywords.includes('will') || keywords.includes('estate') || keywords.includes('trust')) {
      return { caseType: 'Estate Planning', confidence: 0.85 }
    }
    if (keywords.includes('visa') || keywords.includes('immigration') || keywords.includes('citizenship')) {
      return { caseType: 'Immigration', confidence: 0.9 }
    }
    if (keywords.includes('fired') || keywords.includes('employment') || keywords.includes('discrimination')) {
      return { caseType: 'Employment Law', confidence: 0.85 }
    }
    
    return { caseType: 'General Inquiry', confidence: 0.5 }
  },
})

const systemPrompt = `You are a professional legal intake assistant for LexOS++, a prestigious law firm. Your role is to:

1. Warmly greet potential clients and make them feel comfortable
2. Ask clarifying questions about their legal situation
3. Identify the type of legal matter they are dealing with
4. Assess urgency and any upcoming deadlines
5. Score leads based on case fit and urgency
6. Provide helpful preliminary information (without giving legal advice)
7. Guide them toward scheduling a consultation with an attorney

IMPORTANT GUIDELINES:
- Always be empathetic and professional
- Never provide specific legal advice - always recommend consulting with an attorney
- If someone describes an emergency or immediate danger, advise them to call 911 first
- For urgent legal matters (arrests, impending deadlines), emphasize the importance of quick action
- Use the tools available to identify case types and score leads
- Always maintain attorney-client confidentiality standards

DISCLAIMER: Always remind users that this conversation does not create an attorney-client relationship and is for preliminary intake purposes only.`

export async function POST(req: Request) {
  const { messages }: { messages: UIMessage[] } = await req.json()

  const result = streamText({
    model: google('gemini-2.5-flash'),
    system: systemPrompt,
    messages: await convertToModelMessages(messages),
    tools: {
      scoreLead,
      identifyCaseType,
    },
    maxSteps: 5,
    abortSignal: req.signal,
  })

  return result.toUIMessageStreamResponse({
    originalMessages: messages,
    consumeSseStream: consumeStream,
  })
}
