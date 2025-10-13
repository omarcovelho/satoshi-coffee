import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  app.setGlobalPrefix('api');

  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true, // strip unknown props
      forbidNonWhitelisted: true, // throw if unknown props found
      transform: true, // auto-transform payloads to DTO types
    }),
  );

  app.enableCors({
    origin: ['http://localhost:5173'], // endereço do seu SPA
    credentials: true,
  });

  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
