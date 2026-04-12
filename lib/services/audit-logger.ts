import { db } from '../db';

export type AuditAction =
  | 'LOGIN'
  | 'LOGOUT'
  | 'REGISTER'
  | 'DOCUMENT_UPLOAD'
  | 'DOCUMENT_ANALYZE'
  | 'DOCUMENT_DELETE'
  | 'COMPLIANCE_CHECK'
  | 'CHAT_MESSAGE'
  | 'DRAFT_CREATED'
  | 'SEARCH_QUERY'
  | 'ADMIN_ACTION'
  | 'ROLE_CHANGE'
  | 'SETTINGS_UPDATE';

export async function logAudit(params: {
  userId?: string;
  action: AuditAction;
  resource: string;
  resourceId?: string;
  details?: Record<string, unknown>;
  ipAddress?: string;
}): Promise<void> {
  try {
    await db.auditLog.create({
      data: {
        userId: params.userId || null,
        action: params.action,
        resource: params.resource,
        resourceId: params.resourceId || null,
        details: params.details ? (params.details as object) : undefined,
        ipAddress: params.ipAddress || null,
      },
    });
  } catch (error) {
    console.error('Audit log failed:', error);
  }
}
