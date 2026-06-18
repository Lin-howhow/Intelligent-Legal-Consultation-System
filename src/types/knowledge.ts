export interface LawArticle {
  id: number
  lawName: string
  articleNo: string
  chapter: string
  content: string
  effectDate: string
  publishDepartment: string
}

export interface LegalCase {
  id: number
  caseNo: string
  court: string
  judgeDate: string
  summary: string
  result: string
  similarity?: number
  relatedLawIds: number[]
}
