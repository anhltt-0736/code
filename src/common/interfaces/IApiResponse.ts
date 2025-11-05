export interface IApiResponse<T = any> {
  message: string
  statusCode: number
  data?: T
  error?: any
  timestamp: string
  path?: string
}
