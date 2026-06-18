export interface LawReference {
  lawName: string
  articleNo: string
  content: string
}

export interface SimilarCaseReference {
  caseNo: string
  summary: string
}

export interface QaAnswer {
  analysis: string
  lawReferences: LawReference[]
  caseReferences: SimilarCaseReference[]
  suggestions: string[]
}

export interface QaRecord {
  id: number
  question: string
  answer: QaAnswer
  createTime: string
}
