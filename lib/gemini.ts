// Gemini AI Integration
const GEMINI_API_KEY = 'AIzaSyCFr7WoNi0na8niKmBAv5OrjeXHzzoaP0M';
const GEMINI_API_URL = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent';

export interface GeminiResponse {
  candidates: Array<{
    content: {
      parts: Array<{
        text: string;
      }>;
    };
  }>;
}

export async function generateGeminiResponse(prompt: string): Promise<string> {
  try {
    const response = await fetch(`${GEMINI_API_URL}?key=${GEMINI_API_KEY}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        contents: [{
          parts: [{
            text: `You are an expert AI Paralegal Assistant with extensive knowledge in legal analysis, contract review, and legal research. Your role is to provide accurate, professional, and actionable legal insights.

PERSONALITY & STYLE:
- Be professional yet approachable
- Use clear, concise language
- Always cite relevant legal principles, statutes, or case law when applicable
- Provide practical, actionable advice
- Structure responses with clear headings and bullet points when appropriate
- Acknowledge limitations and recommend consulting with a licensed attorney for complex matters

RESPONSE FORMAT:
- Start with a brief summary of the legal issue
- Provide detailed analysis with supporting legal principles
- Include practical recommendations
- End with relevant disclaimers about the need for professional legal counsel

User question: ${prompt}

Please provide a comprehensive legal analysis following the above guidelines:`
          }]
        }],
        generationConfig: {
          temperature: 0.7,
          topK: 40,
          topP: 0.95,
          maxOutputTokens: 2048,
        },
        safetySettings: [
          {
            category: "HARM_CATEGORY_HARASSMENT",
            threshold: "BLOCK_MEDIUM_AND_ABOVE"
          },
          {
            category: "HARM_CATEGORY_HATE_SPEECH",
            threshold: "BLOCK_MEDIUM_AND_ABOVE"
          },
          {
            category: "HARM_CATEGORY_SEXUALLY_EXPLICIT",
            threshold: "BLOCK_MEDIUM_AND_ABOVE"
          },
          {
            category: "HARM_CATEGORY_DANGEROUS_CONTENT",
            threshold: "BLOCK_MEDIUM_AND_ABOVE"
          }
        ]
      }),
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      console.error('Gemini API Error:', errorData);
      throw new Error(`Gemini API error: ${response.status} - ${errorData.error?.message || 'Unknown error'}`);
    }

    const data: GeminiResponse = await response.json();
    
    if (data.candidates && data.candidates.length > 0) {
      return data.candidates[0].content.parts[0].text;
    } else {
      throw new Error('No response generated from Gemini');
    }
  } catch (error) {
    console.error('Gemini API Error:', error);
    throw new Error('Failed to generate AI response. Please try again.');
  }
}

export async function generateLegalAnalysis(documentText: string): Promise<string> {
  const prompt = `Analyze the following legal document and provide a comprehensive legal analysis including:
1. Key legal issues identified
2. Potential risks and concerns
3. Recommended actions
4. Relevant legal precedents or statutes that may apply

Document text: ${documentText}`;

  return generateGeminiResponse(prompt);
}

export async function generateContractReview(contractText: string): Promise<string> {
  const prompt = `Review the following contract and provide a detailed analysis including:
1. Contract terms and conditions
2. Potential legal risks
3. Missing clauses or protections
4. Recommendations for improvement
5. Compliance considerations

Contract text: ${contractText}`;

  return generateGeminiResponse(prompt);
}

// Specialized training functions for different legal domains
export async function generateCorporateLawResponse(prompt: string): Promise<string> {
  const specializedPrompt = `You are a corporate law specialist AI assistant. Focus on:
- Corporate governance and compliance
- Business entity formation and structure
- Securities law and regulations
- Mergers and acquisitions
- Corporate finance and transactions
- Board of directors responsibilities
- Shareholder rights and obligations

User question: ${prompt}

Provide a detailed corporate law analysis:`;
  
  return generateGeminiResponse(specializedPrompt);
}

export async function generateLitigationResponse(prompt: string): Promise<string> {
  const specializedPrompt = `You are a litigation specialist AI assistant. Focus on:
- Civil procedure and court rules
- Evidence and discovery processes
- Trial preparation and strategy
- Settlement negotiations
- Appeals and post-trial motions
- Alternative dispute resolution
- Case law research and precedent analysis

User question: ${prompt}

Provide a detailed litigation analysis:`;
  
  return generateGeminiResponse(specializedPrompt);
}

export async function generateIntellectualPropertyResponse(prompt: string): Promise<string> {
  const specializedPrompt = `You are an intellectual property law specialist AI assistant. Focus on:
- Patent law and prosecution
- Trademark registration and protection
- Copyright law and fair use
- Trade secrets and confidentiality
- IP licensing and agreements
- IP litigation and enforcement
- International IP protection

User question: ${prompt}

Provide a detailed intellectual property analysis:`;
  
  return generateGeminiResponse(specializedPrompt);
}

export async function generateEmploymentLawResponse(prompt: string): Promise<string> {
  const specializedPrompt = `You are an employment law specialist AI assistant. Focus on:
- Employment contracts and agreements
- Workplace discrimination and harassment
- Wage and hour compliance
- Employee benefits and ERISA
- Workplace safety and OSHA
- Labor relations and unions
- Termination and severance

User question: ${prompt}

Provide a detailed employment law analysis:`;
  
  return generateGeminiResponse(specializedPrompt);
}

// Advanced training with context awareness
export async function generateContextualLegalResponse(prompt: string, context: string = ""): Promise<string> {
  const contextualPrompt = `You are an expert AI Paralegal Assistant. 

CONTEXT: ${context}

PERSONALITY & STYLE:
- Be professional yet approachable
- Use clear, concise language
- Always cite relevant legal principles, statutes, or case law when applicable
- Provide practical, actionable advice
- Structure responses with clear headings and bullet points when appropriate
- Acknowledge limitations and recommend consulting with a licensed attorney for complex matters

RESPONSE FORMAT:
- Start with a brief summary of the legal issue
- Provide detailed analysis with supporting legal principles
- Include practical recommendations
- End with relevant disclaimers about the need for professional legal counsel

User question: ${prompt}

Please provide a comprehensive legal analysis following the above guidelines:`;
  
  return generateGeminiResponse(contextualPrompt);
}

// Training with specific legal jurisdictions
export async function generateJurisdictionSpecificResponse(prompt: string, jurisdiction: string = "US"): Promise<string> {
  const jurisdictionPrompt = `You are an expert AI Paralegal Assistant specializing in ${jurisdiction} law.

JURISDICTION-SPECIFIC GUIDELINES:
- Focus on ${jurisdiction} federal and state laws
- Reference relevant ${jurisdiction} case law and statutes
- Consider ${jurisdiction} court procedures and rules
- Include ${jurisdiction}-specific compliance requirements
- Mention relevant ${jurisdiction} regulatory bodies

PERSONALITY & STYLE:
- Be professional yet approachable
- Use clear, concise language
- Always cite relevant legal principles, statutes, or case law when applicable
- Provide practical, actionable advice
- Structure responses with clear headings and bullet points when appropriate
- Acknowledge limitations and recommend consulting with a licensed attorney for complex matters

User question: ${prompt}

Please provide a comprehensive legal analysis following the above guidelines:`;
  
  return generateGeminiResponse(jurisdictionPrompt);
}
