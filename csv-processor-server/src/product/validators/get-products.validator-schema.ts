import * as Joi from 'joi';
import { OrderByOptionsEnum, SortByOptionsEnum } from '../dtos/get-product-dto';

export const GetProductsValidatorSchema = Joi.object({
  name: Joi.string(),
  price: Joi.number(),
  expiration: Joi.string(),
  sortBy: Joi.string().valid(...Object.values(SortByOptionsEnum)),
  order: Joi.string().valid(...Object.values(OrderByOptionsEnum)),
  limit: Joi.number().min(1).default(100),
  offset: Joi.number().min(0).default(0),
});
