import { ApiProperty } from '@nestjs/swagger';

export class UploadCsvDto {
  @ApiProperty({
    type: 'string',
    format: 'binary',
    description: 'CSV file to be sent.',
  })
  file: Express.Multer.File;
}
