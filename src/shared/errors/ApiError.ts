export class ApiError extends Error {
  constructor(
    public readonly statusCode: number,
    public readonly translationKey: string,
  ) {
    super(translationKey);
  }
}
