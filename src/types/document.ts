export interface DocumentTemplate {
  id: number
  templateName: string
  description: string
  fields: Array<{
    key: string
    label: string
    placeholder: string
  }>
}

export interface UserDocument {
  id: number
  templateId: number
  title: string
  fullContent: string
  createTime: string
}
