import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import SwaggerInitializer from './shared/initializers/swagger.initializer';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.enableCors({
    origin: '*',
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
    allowedHeaders: 'Content-Type, Accept, Origin',
  });
  SwaggerInitializer.run(app);
  await app.listen(3000);
}
bootstrap();
