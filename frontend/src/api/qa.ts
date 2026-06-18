import request from './request'
import type { QaAnswer, QaRecord } from '../types/qa'

export function askQuestionApi(question: string) {
  return request.post<unknown, QaAnswer>('/qa/ask', { question })
}

export function getQaRecordsApi() {
  return request.get<unknown, QaRecord[]>('/qa/records')
}
