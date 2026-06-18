import request from './request'
import type { PageResult } from '../types/api'
import type { LawArticle, LegalCase } from '../types/knowledge'

export function searchLawArticles(params: { keyword: string; page: number; pageSize: number }) {
  return request.get<unknown, PageResult<LawArticle>>('/law-articles', { params })
}

export function searchLegalCases(params: { keyword: string; page: number; pageSize: number }) {
  return request.get<unknown, PageResult<LegalCase>>('/legal-cases', { params })
}

export function getLawArticle(id: number) {
  return request.get<unknown, LawArticle>(`/law-articles/${id}`)
}

export function getLegalCase(id: number) {
  return request.get<unknown, LegalCase>(`/legal-cases/${id}`)
}
