export class APIError extends Error {
  public statusCode: number;
  public status: string;
  public errors: Record<string, string | string[]>;

  constructor(
    message: string,
    statusCode: number,
    status: string,
    errors: Record<string, string | string[]>
  ) {
    super(message);
    this.status = status;
    this.statusCode = statusCode;
    this.errors = errors;
    // Capture the stack trace but exclude the constructor call from it
    Error.captureStackTrace(this, this.constructor);
  }
}
