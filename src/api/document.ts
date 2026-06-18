import request from './request'
import type { DocumentTemplate, UserDocument } from '../types/document'

export function getDocumentTemplatesApi() {
  return request.get<unknown, DocumentTemplate[]>('/documents/templates')
}

export function generateDocumentApi(params: { templateId: number; formData: Record<string, string> }) {
  return request.post<unknown, UserDocument>('/documents/generate', params)
}

export function getMyDocumentsApi() {
  return request.get<unknown, UserDocument[]>('/documents/my')
}
