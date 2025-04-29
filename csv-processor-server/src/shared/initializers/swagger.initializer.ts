import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { INestApplication } from '@nestjs/common';

export default class SwaggerInitializer {
  static run(app: INestApplication): INestApplication {
    const config = new DocumentBuilder()
      .setTitle('CSV Processor Docs')
      .setDescription('The CSV Processor API Documentation')
      .setVersion('1.0')
      .build();

    const document = SwaggerModule.createDocument(app, config);
    SwaggerModule.setup('/api/docs', app, document);
    return app;
  }
}
