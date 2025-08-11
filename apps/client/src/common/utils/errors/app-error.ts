export class APPError extends Error {
  public errors: Record<string, string | string[]>;

  constructor(message: string, errors: Record<string, string | string[]>) {
    super(message);
    this.errors = errors;

    Error.captureStackTrace(this, this.constructor);
  }
}
