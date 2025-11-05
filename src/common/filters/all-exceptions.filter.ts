import { Catch, type ArgumentsHost, type ExceptionFilter, HttpException, Logger } from "@nestjs/common"
import type { Request, Response } from "express"
import type { IApiResponse } from "../interfaces/IApiResponse"

@Catch()
export class AllExceptionsFilter implements ExceptionFilter {
  private readonly logger = new Logger(AllExceptionsFilter.name)

  catch(exception: unknown, host: ArgumentsHost) {
    const ctx = host.switchToHttp()
    const response = ctx.getResponse<Response>()
    const request = ctx.getRequest<Request>()

    let status: number
    let message: string
    let error: any

    if (exception instanceof HttpException) {
      // Bắt các lỗi HTTP (biết trước - lỗi http)
      status = exception.getStatus()
      const exceptionResponse = exception.getResponse()

      message = (exceptionResponse as Record<string, any>).message || exception.getResponse()
      error = exceptionResponse
    } else {
      // Bắt các lỗi khác
      status = 500
      message = (exception as Error).message || "Internal Server Error"
      error = exception
    }

    const errorResponse: IApiResponse = {
      message,
      statusCode: status,
      timestamp: new Date().toISOString(),
      path: request.url,
      error: process.env.NODE_ENV === "production" ? undefined : error,
    }

    this.logger.error(`Error: ${message}`, error)
    response.status(status).json(errorResponse)
  }
}
