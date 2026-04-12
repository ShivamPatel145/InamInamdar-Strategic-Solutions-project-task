import { streamText, convertToModelMessages, UIMessage } from "ai"
import { createGoogleGenerativeAI } from "@ai-sdk/google"

const google = createGoogleGenerativeAI({
  apiKey: process.env.GEMINI_API_KEY || process.env.GOOGLE_GENERATIVE_AI_API_KEY,
})
const DOCUMENT_TEMPLATES = {
  demand_letter: {
    name: "Demand Letter",
    systemPrompt: `You are an expert legal document drafter specializing in demand letters. 
Generate a professional demand letter based on the provided case details.
Include proper legal formatting with:
- Professional letterhead placeholder
- Date and recipient address block
- Re: line with case reference
- Clear statement of facts
- Legal basis for the demand
- Specific demand with deadline
- Professional closing with attorney signature block

Use formal legal language but keep it clear and persuasive.`
  },
  client_intake: {
    name: "Client Intake Form",
    systemPrompt: `You are an expert at creating comprehensive client intake forms for law firms.
Generate a detailed client intake questionnaire based on the practice area and case type.
Include sections for:
- Personal information
- Contact details
- Case-specific questions
- Relevant dates and deadlines
- Document checklist
- Authorization signatures

Format as a clear, organized form with appropriate fields.`
  },
  retainer_agreement: {
    name: "Retainer Agreement",
    systemPrompt: `You are an expert legal document drafter specializing in attorney-client retainer agreements.
Generate a comprehensive retainer agreement based on the provided details.
Include:
- Parties identification
- Scope of representation
- Fee structure and billing practices
- Retainer amount and replenishment terms
- Client responsibilities
- Termination provisions
- Dispute resolution
- Signature blocks

Use clear legal language appropriate for client understanding.`
  },
  motion_template: {
    name: "Motion Template",
    systemPrompt: `You are an expert legal document drafter specializing in court motions.
Generate a properly formatted motion template based on the provided case details.
Include:
- Court caption with proper formatting
- Case number and parties
- Title of motion
- Introduction/Statement of relief sought
- Statement of facts
- Legal argument with citations placeholder
- Conclusion
- Prayer for relief
- Certificate of service
- Attorney signature block

Use formal court document formatting and language.`
  },
  settlement_agreement: {
    name: "Settlement Agreement",
    systemPrompt: `You are an expert legal document drafter specializing in settlement agreements.
Generate a comprehensive settlement agreement based on the provided terms.
Include:
- Recitals explaining the dispute
- Release provisions
- Settlement terms and payment schedule
- Confidentiality provisions
- Non-disparagement clause
- Representations and warranties
- General provisions (governing law, entire agreement, etc.)
- Signature blocks for all parties

Use clear, enforceable legal language.`
  }
}

export async function POST(request: Request) {
  try {
    const { messages, documentType } = await request.json() as {
      messages: UIMessage[]
      documentType: keyof typeof DOCUMENT_TEMPLATES
    }
    
    const template = DOCUMENT_TEMPLATES[documentType] || DOCUMENT_TEMPLATES.demand_letter
    
    const result = streamText({
      model: google("gemini-2.5-flash"),
      system: `${template.systemPrompt}

Additional instructions:
- Format the document using markdown for clear structure
- Use **bold** for important terms and headings
- Use proper legal document formatting conventions
- Include [PLACEHOLDER] markers for information that needs to be filled in
- Be thorough but concise
- Ensure all required legal elements are present`,
      messages: await convertToModelMessages(messages),
      maxOutputTokens: 4000,
    })
    
    return result.toUIMessageStreamResponse()
  } catch (error) {
    console.error("Document generation error:", error)
    return new Response(
      JSON.stringify({ error: "Failed to generate document" }),
      { status: 500, headers: { "Content-Type": "application/json" } }
    )
  }
}
