export type ApiResponseFields = {
  headers: {
    requestid: string,
    responseid: string,
    response_server_time: string,
  },
  errorCode: number,
  body?: unknown
}
