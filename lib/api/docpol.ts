// Cliente tipado de DOCPOL (bootstrap Fase 1). Envuelve el mutator httpClient.
// NOTA: es un puente temporal mientras se adopta el cliente generado por orval
// desde el OpenAPI del backend (ADR-005). Las pantallas de dominio posteriores
// deben migrar a los hooks generados.
import { httpClient } from './http-client';

export interface SessionUser {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
}

export interface AuthResponse {
  accessToken: string;
  onboardingDone: boolean;
  user: SessionUser;
}

export interface UserProfile {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  grade: string | null;
  dni: string | null;
  cip: string | null;
  phone: string | null;
  role: string;
  onboardingDone: boolean;
  emailVerified: boolean;
  unit: { id: string; name: string; sigla: string } | null;
  planCode: string | null;
  credits: number;
}

export type UnitType = 'REGPOL' | 'DIVINCRI' | 'DEPINCRI' | 'COMISARIA' | 'OTRA';

export interface Unit {
  id: string;
  name: string;
  sigla: string;
  type: UnitType;
  parentId: string | null;
  district: string | null;
  province: string | null;
  department: string | null;
}

export type AssetKind = 'logo' | 'sello_redondo' | 'sello_membrete' | 'firma' | 'escudo';

export interface AssetView {
  id: string;
  kind: AssetKind;
  url: string;
  widthMm: number | null;
  heightMm: number | null;
}

export interface RegisterInput {
  email: string;
  password: string;
  firstName: string;
  lastName: string;
}
export interface LoginInput {
  email: string;
  password: string;
}
export interface UpdateProfileInput {
  firstName?: string;
  lastName?: string;
  grade?: string;
  dni?: string;
  cip?: string;
  phone?: string;
}
export interface CreateUnitInput {
  name: string;
  sigla: string;
  type: UnitType;
  parentId?: string;
  address?: string;
  reference?: string;
  district?: string;
  province?: string;
  department?: string;
}

// ── Casos y partes ────────────────────────────────────────────────────────────
export type CaseStatus = 'open' | 'archived';
export type PartyRole =
  | 'denunciante'
  | 'denunciado'
  | 'testigo'
  | 'agraviado'
  | 'imputado'
  | 'interviniente'
  | 'otro';

export interface CaseListItem {
  id: string;
  title: string;
  crimeType: string | null;
  status: CaseStatus;
  partyCount: number;
  createdAt: string;
}

export interface CaseListResponse {
  items: CaseListItem[];
  total: number;
  page: number;
  pageSize: number;
}

export interface PartyView {
  id: string;
  partyRole: PartyRole;
  ordinal: number;
  fullName: string;
  dni: string | null;
  age: number | null;
  phone: string | null;
  address: string | null;
  extra: Record<string, unknown>;
}

export interface CaseDetail {
  id: string;
  title: string;
  crimeType: string | null;
  fiscalName: string | null;
  fiscalia: string | null;
  occurredAt: string | null;
  reportedAt: string | null;
  status: CaseStatus;
  createdAt: string;
  updatedAt: string;
  parties: PartyView[];
}

export interface CreateCaseInput {
  title: string;
  crimeType?: string;
  fiscalName?: string;
  fiscalia?: string;
  occurredAt?: string;
  reportedAt?: string;
}

export interface CreatePartyInput {
  partyRole: PartyRole;
  ordinal?: number;
  fullName: string;
  dni?: string;
  age?: number;
  phone?: string;
  address?: string;
  extra?: Record<string, unknown>;
}

// ── Plantillas y documentos ───────────────────────────────────────────────────
export type TemplateCategory =
  | 'actas'
  | 'investigacion'
  | 'administrativos'
  | 'inteligencia'
  | 'planes_ordenes'
  | 'otros';

export interface TemplateListItem {
  code: string;
  name: string;
  category: TemplateCategory;
  classification: string;
  aiAllowed: boolean;
  minPlan: string;
  ready: boolean;
}

export interface FieldDef {
  key: string;
  type: string;
  label?: string;
  source?: string;
  required?: boolean;
  auto?: boolean;
  format?: string;
  hint?: string;
  options?: string[];
  expands?: string[];
  min?: number;
  max?: number;
  fields?: FieldDef[];
}
export interface SectionDef {
  id: string;
  title: string;
  fields: FieldDef[];
}
export interface FieldsSchema {
  code: string;
  version: number;
  sections: SectionDef[];
  conformity_rules?: string[];
}
export interface TemplateDetail {
  code: string;
  name: string;
  category: TemplateCategory;
  minPlan: string;
  aiAllowed: boolean;
  version: number | null;
  fieldsSchema: FieldsSchema | null;
}

export type DocumentStatus = 'draft' | 'final';
export interface DocumentDetail {
  id: string;
  caseId: string | null;
  templateCode: string;
  templateName: string;
  title: string;
  correlative: string | null;
  number: number | null;
  year: number | null;
  status: DocumentStatus;
  data: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
}
export interface DocumentListItem {
  id: string;
  caseId: string | null;
  templateCode: string;
  templateName: string;
  title: string;
  correlative: string | null;
  status: DocumentStatus;
  createdAt: string;
}
export interface ConformityIssue {
  field: string;
  message: string;
}
export interface ConformityResult {
  valid: boolean;
  errors: ConformityIssue[];
  warnings: ConformityIssue[];
}
export interface ExportResult {
  format: 'docx' | 'pdf';
  url: string;
  watermarked: boolean;
  sizeBytes: number;
}

export const api = {
  register: (data: RegisterInput) =>
    httpClient<AuthResponse>({ url: '/api/v1/auth/register', method: 'POST', data }),
  login: (data: LoginInput) =>
    httpClient<AuthResponse>({ url: '/api/v1/auth/login', method: 'POST', data }),
  refresh: () =>
    httpClient<{ accessToken: string }>({ url: '/api/v1/auth/refresh', method: 'POST' }),
  logout: () => httpClient<{ ok: true }>({ url: '/api/v1/auth/logout', method: 'POST' }),

  getMe: () => httpClient<UserProfile>({ url: '/api/v1/users/me', method: 'GET' }),
  updateProfile: (data: UpdateProfileInput) =>
    httpClient<UserProfile>({ url: '/api/v1/users/me', method: 'PATCH', data }),
  completeOnboarding: () =>
    httpClient<{ ok: true }>({ url: '/api/v1/users/me/onboarding/complete', method: 'POST' }),

  searchUnits: (query?: string, type?: UnitType) =>
    httpClient<Unit[]>({ url: '/api/v1/units', method: 'GET', params: { query, type } }),
  setUnit: (data: { unitId?: string; newUnit?: CreateUnitInput }) =>
    httpClient<UserProfile>({ url: '/api/v1/users/me/unit', method: 'PUT', data }),

  listAssets: () => httpClient<AssetView[]>({ url: '/api/v1/users/me/assets', method: 'GET' }),
  addAsset: (form: FormData) =>
    httpClient<AssetView>({ url: '/api/v1/users/me/assets', method: 'POST', data: form }),
  deleteAsset: (id: string) =>
    httpClient<{ ok: true }>({ url: `/api/v1/users/me/assets/${id}`, method: 'DELETE' }),

  // Casos
  listCases: (params?: { query?: string; status?: CaseStatus; page?: number; pageSize?: number }) =>
    httpClient<CaseListResponse>({ url: '/api/v1/cases', method: 'GET', params }),
  createCase: (data: CreateCaseInput) =>
    httpClient<CaseDetail>({ url: '/api/v1/cases', method: 'POST', data }),
  getCase: (id: string) => httpClient<CaseDetail>({ url: `/api/v1/cases/${id}`, method: 'GET' }),
  updateCase: (id: string, data: Partial<CreateCaseInput> & { status?: CaseStatus }) =>
    httpClient<CaseDetail>({ url: `/api/v1/cases/${id}`, method: 'PATCH', data }),
  deleteCase: (id: string) =>
    httpClient<{ ok: true }>({ url: `/api/v1/cases/${id}`, method: 'DELETE' }),

  // Partes
  addParty: (caseId: string, data: CreatePartyInput) =>
    httpClient<PartyView>({ url: `/api/v1/cases/${caseId}/parties`, method: 'POST', data }),
  updateParty: (caseId: string, partyId: string, data: Partial<CreatePartyInput>) =>
    httpClient<PartyView>({
      url: `/api/v1/cases/${caseId}/parties/${partyId}`,
      method: 'PATCH',
      data,
    }),
  deleteParty: (caseId: string, partyId: string) =>
    httpClient<{ ok: true }>({
      url: `/api/v1/cases/${caseId}/parties/${partyId}`,
      method: 'DELETE',
    }),

  // Plantillas
  listTemplates: (params?: { category?: TemplateCategory; search?: string; onlyReady?: boolean }) =>
    httpClient<TemplateListItem[]>({ url: '/api/v1/templates', method: 'GET', params }),
  getTemplate: (code: string) =>
    httpClient<TemplateDetail>({ url: `/api/v1/templates/${code}`, method: 'GET' }),

  // Documentos
  listDocuments: (params?: {
    query?: string;
    caseId?: string;
    templateCode?: string;
    page?: number;
    pageSize?: number;
  }) =>
    httpClient<{ items: DocumentListItem[]; total: number; page: number; pageSize: number }>({
      url: '/api/v1/documents',
      method: 'GET',
      params,
    }),
  createDocument: (data: { caseId?: string; templateCode: string; title?: string; data: Record<string, unknown> }) =>
    httpClient<DocumentDetail>({ url: '/api/v1/documents', method: 'POST', data }),
  getDocument: (id: string) =>
    httpClient<DocumentDetail>({ url: `/api/v1/documents/${id}`, method: 'GET' }),
  updateDocument: (id: string, data: { title?: string; data?: Record<string, unknown> }) =>
    httpClient<DocumentDetail>({ url: `/api/v1/documents/${id}`, method: 'PATCH', data }),
  deleteDocument: (id: string) =>
    httpClient<{ ok: true }>({ url: `/api/v1/documents/${id}`, method: 'DELETE' }),
  validateDocument: (id: string) =>
    httpClient<ConformityResult>({ url: `/api/v1/documents/${id}/validate`, method: 'POST' }),
  finalizeDocument: (id: string) =>
    httpClient<DocumentDetail>({ url: `/api/v1/documents/${id}/finalize`, method: 'POST' }),
  exportDocument: (id: string, format: 'docx' | 'pdf') =>
    httpClient<ExportResult>({
      url: `/api/v1/documents/${id}/export`,
      method: 'POST',
      data: { format },
    }),

  // Asistente ESCRIBA (IA)
  getAiProvider: () =>
    httpClient<{ provider: string; online: boolean }>({ url: '/api/v1/ai/provider', method: 'GET' }),
  createAiSession: (data: { caseId?: string; documentId?: string; purpose: string }) =>
    httpClient<{ id: string; model: string }>({ url: '/api/v1/ai/sessions', method: 'POST', data }),
  getAiMessages: (sessionId: string) =>
    httpClient<AiMessageView[]>({ url: `/api/v1/ai/sessions/${sessionId}/messages`, method: 'GET' }),
  sendAiMessage: (sessionId: string, content: string) =>
    httpClient<{ content: string; cost: number }>({
      url: `/api/v1/ai/sessions/${sessionId}/messages`,
      method: 'POST',
      data: { content },
    }),

  // Chat del Manual (M11)
  getManualStatus: () =>
    httpClient<ManualStatus>({ url: '/api/v1/manual/status', method: 'GET' }),
  askManual: (question: string) =>
    httpClient<ManualAnswer>({ url: '/api/v1/manual/ask', method: 'POST', data: { question } }),
};

export interface ManualStatus {
  provider: string;
  online: boolean;
  chunks: number;
  manualVersion: string;
  llmOnline: boolean;
}
export interface ManualCitation {
  n: number;
  page: number;
  chapter: string | null;
  section: string | null;
  score: number;
  snippet: string;
}
export interface ManualAnswer {
  answer: string;
  citations: ManualCitation[];
  cost: number;
  grounded: boolean;
}

export interface AiMessageView {
  id: string;
  role: 'user' | 'assistant' | 'system';
  content: string;
  createdAt: string;
}
