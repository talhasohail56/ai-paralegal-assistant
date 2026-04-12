import { generateGeminiResponse } from '../gemini';

export type DraftType = 'NDA' | 'RENTAL_AGREEMENT' | 'CONTRACT' | 'EMPLOYMENT_CONTRACT' | 'SERVICE_AGREEMENT';

export interface DraftParams {
  type: DraftType;
  parties: { name: string; role: string; address?: string }[];
  jurisdiction?: string;
  customTerms?: string;
  effectiveDate?: string;
  duration?: string;
  // NDA specific
  confidentialInfo?: string;
  // Rental specific
  propertyAddress?: string;
  rentAmount?: string;
  securityDeposit?: string;
  // Contract specific
  scope?: string;
  paymentTerms?: string;
  deliverables?: string;
}

const TEMPLATES: Record<DraftType, (params: DraftParams) => string> = {
  NDA: (params) => `Generate a professional Non-Disclosure Agreement (NDA) with the following details:
Parties: ${params.parties.map((p) => `${p.name} (${p.role})`).join(', ')}
Jurisdiction: ${params.jurisdiction || 'United States'}
Effective Date: ${params.effectiveDate || 'Upon execution'}
Duration: ${params.duration || '2 years'}
Confidential Information includes: ${params.confidentialInfo || 'all proprietary business information, trade secrets, financial data, customer lists, and technical documentation'}
${params.customTerms ? `Additional Terms: ${params.customTerms}` : ''}

Include these sections:
1. Recitals
2. Definition of Confidential Information
3. Obligations of Receiving Party
4. Exclusions from Confidential Information
5. Term and Termination
6. Return of Materials
7. Remedies
8. Governing Law
9. Entire Agreement
10. Signatures

Format as a complete, ready-to-sign legal document with proper legal language.`,

  RENTAL_AGREEMENT: (params) => `Generate a professional Residential Rental/Lease Agreement with the following details:
Landlord: ${params.parties.find((p) => p.role === 'landlord')?.name || params.parties[0]?.name}
Tenant: ${params.parties.find((p) => p.role === 'tenant')?.name || params.parties[1]?.name}
Property Address: ${params.propertyAddress || '[Property Address]'}
Monthly Rent: ${params.rentAmount || '[Rent Amount]'}
Security Deposit: ${params.securityDeposit || '[Security Deposit]'}
Lease Term: ${params.duration || '12 months'}
Jurisdiction: ${params.jurisdiction || 'United States'}
${params.customTerms ? `Additional Terms: ${params.customTerms}` : ''}

Include these sections:
1. Parties and Property
2. Term of Lease
3. Rent and Payment Terms
4. Security Deposit
5. Utilities and Services
6. Maintenance and Repairs
7. Rules and Regulations
8. Entry by Landlord
9. Termination and Default
10. Governing Law
11. Signatures

Format as a complete, ready-to-sign legal document.`,

  CONTRACT: (params) => `Generate a professional General Business Contract with the following details:
Parties: ${params.parties.map((p) => `${p.name} (${p.role})`).join(', ')}
Scope of Work: ${params.scope || '[Scope Description]'}
Payment Terms: ${params.paymentTerms || '[Payment Terms]'}
Deliverables: ${params.deliverables || '[Deliverables]'}
Duration: ${params.duration || 'As specified'}
Jurisdiction: ${params.jurisdiction || 'United States'}
${params.customTerms ? `Additional Terms: ${params.customTerms}` : ''}

Include standard sections: Recitals, Scope, Payment, Deliverables, Warranties, Indemnification, Limitation of Liability, IP Rights, Confidentiality, Termination, Force Majeure, Dispute Resolution, Governing Law, Entire Agreement, Signatures.

Format as a complete, ready-to-sign legal document.`,

  EMPLOYMENT_CONTRACT: (params) => `Generate a professional Employment Contract with the following details:
Employer: ${params.parties.find((p) => p.role === 'employer')?.name || params.parties[0]?.name}
Employee: ${params.parties.find((p) => p.role === 'employee')?.name || params.parties[1]?.name}
Position/Role: ${params.scope || '[Job Title]'}
Compensation: ${params.paymentTerms || '[Salary/Compensation]'}
Start Date: ${params.effectiveDate || '[Start Date]'}
Duration: ${params.duration || 'At-will'}
Jurisdiction: ${params.jurisdiction || 'United States'}
${params.customTerms ? `Additional Terms: ${params.customTerms}` : ''}

Include: Position & Duties, Compensation & Benefits, Work Schedule, Confidentiality, Non-Compete, IP Assignment, Termination, Severance, Governing Law, Signatures.

Format as a complete, ready-to-sign legal document.`,

  SERVICE_AGREEMENT: (params) => `Generate a professional Service Agreement with the following details:
Service Provider: ${params.parties.find((p) => p.role === 'provider')?.name || params.parties[0]?.name}
Client: ${params.parties.find((p) => p.role === 'client')?.name || params.parties[1]?.name}
Services: ${params.scope || '[Service Description]'}
Fee: ${params.paymentTerms || '[Fee Structure]'}
Duration: ${params.duration || 'As specified'}
Jurisdiction: ${params.jurisdiction || 'United States'}
${params.customTerms ? `Additional Terms: ${params.customTerms}` : ''}

Include: Service Description, Fees & Payment, Term, Deliverables, Warranties, Indemnification, Liability, Confidentiality, Termination, Independent Contractor, Governing Law, Signatures.

Format as a complete, ready-to-sign legal document.`,
};

export async function generateDraft(params: DraftParams): Promise<{
  content: string;
  templateType: DraftType;
  title: string;
}> {
  const templateFn = TEMPLATES[params.type];
  if (!templateFn) {
    throw new Error(`Unsupported draft type: ${params.type}`);
  }

  const prompt = templateFn(params);
  const content = await generateGeminiResponse(prompt);

  const partyNames = params.parties.map((p) => p.name).join(' - ');
  const title = `${params.type.replace(/_/g, ' ')} - ${partyNames}`;

  return { content, templateType: params.type, title };
}
