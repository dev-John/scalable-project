import { PipeTransform, Injectable } from '@nestjs/common';
import {
  ArraySchema,
  ObjectSchema,
  NumberSchema,
  AlternativesSchema,
} from 'joi';
import { MultipleValidationError } from '../errors/multiple-validation.error';

@Injectable()
export class JoiValidationPipe implements PipeTransform {
  constructor(
    private schema:
      | AlternativesSchema
      | ObjectSchema
      | ArraySchema
      | NumberSchema,
  ) {}

  transform(value: any) {
    const { error } = this.schema.validate(value, {
      abortEarly: false,
      convert: true,
    });
    if (error) {
      throw new MultipleValidationError(error);
    }
    return value;
  }
}
