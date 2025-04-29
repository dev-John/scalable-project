import { HttpException, HttpStatus } from '@nestjs/common';
import { ValidationError } from 'joi';

export class MultipleValidationError extends HttpException {
  constructor(readonly error: ValidationError) {
    super(
      error.details.map((detail) => ({
        statusCode: HttpStatus.BAD_REQUEST,
        title: 'Invalid Request',
        detail: detail.message,
      })),
      HttpStatus.BAD_REQUEST,
    );
  }
}
