import {
  Controller,
  Get,
  Post,
  Query,
  UploadedFile,
  UseInterceptors,
} from '@nestjs/common';
import { ProductService } from './product.service';
import { FileInterceptor } from '@nestjs/platform-express';
import { extname } from 'path';
import { diskStorage } from 'multer';
import { GetProductDto } from './dtos/get-product-dto';
import { GetProductsValidatorSchema } from './validators/get-products.validator-schema';
import { ApiBody, ApiConsumes, ApiTags } from '@nestjs/swagger';
import { UploadCsvDto } from './dtos/upload-products-csv.dto';
import { randomUUID } from 'crypto';
import { JoiValidationPipe } from '../shared/pipes/joi-validation.pipe';

@ApiTags('Products')
@Controller('products')
export class ProductController {
  constructor(private readonly productService: ProductService) {}

  @Post('upload')
  @UseInterceptors(
    FileInterceptor('file', {
      storage: diskStorage({
        destination: './uploads',
        filename: (req, file, cb) => {
          const ext = extname(file.originalname);
          cb(null, `${Date.now()}${ext}`);
        },
      }),
    }),
  )
  @ApiConsumes('multipart/form-data')
  @ApiBody({ type: UploadCsvDto })
  async uploadProductsCsv(@UploadedFile() file: Express.Multer.File) {
    const processId = randomUUID();

    return this.productService.queueCSVProcessing(file.path, processId);
  }

  @Get()
  async getProducts(
    @Query(new JoiValidationPipe(GetProductsValidatorSchema))
    queryParams: GetProductDto,
  ) {
    return this.productService.getProducts(queryParams);
  }
}
