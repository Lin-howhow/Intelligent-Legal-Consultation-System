import request from './request'
import type { LegalCase } from '../types/knowledge'

export function searchSimilarCasesApi(description: string) {
  return request.post<unknown, LegalCase[]>('/cases/similarity', { description })
}
