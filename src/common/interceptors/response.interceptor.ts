import { Injectable, type NestInterceptor, type ExecutionContext, type CallHandler } from "@nestjs/common"
import type { Observable } from "rxjs"
import { map } from "rxjs/operators"
import type { IApiResponse } from "../interfaces/IApiResponse"

@Injectable()
export class ResponseInterceptor implements NestInterceptor {
  intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
    return next.handle().pipe(
      map((data) => {
        const response = context.switchToHttp().getResponse()
        const statusCode = response.statusCode

        return {
          message: "Success",
          statusCode,
          data,
          timestamp: new Date().toISOString(),
        } as IApiResponse
      }),
    )
  }
}
