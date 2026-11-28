import { NestFactory } from '@nestjs/core';
import { Logger, ValidationPipe } from '@nestjs/common';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import helmet from 'helmet';
import { AppModule, ObserveInstrument } from './app.module.js';
import { AllExceptionsFilter } from './common/filters/all-exceptions.filter.js';
import { LoggingInterceptor } from './common/interceptors/logging.interceptor.js';
import { TransformInterceptor } from './common/interceptors/transform.interceptor.js';
import { TrimPipe } from './common/pipes/trim.pipe.js';

async function bootstrap() {
  const app = await NestFactory.create(AppModule, { instrument: ObserveInstrument });
  const logger = new Logger('Bootstrap');

  // ---------- Security ----------
  app.use(helmet()); // secure HTTP headers (XSS, clickjacking, MIME sniffing...)
  app.enableCors({
    origin: process.env.CORS_ORIGIN?.split(',') ?? ['http://localhost:3000'],
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE'],
    allowedHeaders: ['Content-Type', 'x-api-key'],
  });
  app.enableShutdownHooks(); // closes DB connections cleanly on Ctrl+C / SIGTERM

  // ---------- Pipes (run in order: trim -> validate) ----------
  app.useGlobalPipes(
    new TrimPipe(),
    new ValidationPipe({
      whitelist: true, // strips fields not in the DTO
      forbidNonWhitelisted: true, // 400 if unknown fields are sent
      transform: true, // plain JSON -> DTO class instances (and "1990-01-01" -> Date)
      stopAtFirstError: true, // one message per field
    }),
  );

  // ---------- Interceptors & exception filter ----------
  app.useGlobalInterceptors(new LoggingInterceptor(), new TransformInterceptor());
  app.useGlobalFilters(new AllExceptionsFilter());
  // Guards (ApiKeyGuard + rate limiting) are registered in AppModule so they can use DI

  // ---------- Swagger ----------
  const swaggerConfig = new DocumentBuilder()
    .setTitle('Users API')
    .setDescription('Insert, update, get and filter users')
    .setVersion('1.0')
    .addApiKey({ type: 'apiKey', name: 'x-api-key', in: 'header' }, 'api-key')
    .build();
  const document = SwaggerModule.createDocument(app, swaggerConfig);
  SwaggerModule.setup('api', app, document); // Swagger UI at /api

  const port = process.env.PORT || 3000;
  await app.listen(port);
  logger.log(`App:     http://localhost:${port}`);
  logger.log(`Swagger: http://localhost:${port}/api`);
}
bootstrap();
