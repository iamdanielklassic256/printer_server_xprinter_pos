// eslint-disable-next-line @typescript-eslint/no-var-requires
require('dotenv').config();
import { ValidationPipe } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { json } from 'express';
import { rateLimit } from 'express-rate-limit';
import helmet from 'helmet';
import { AppModule } from './app.module';
import { E_TOO_MANY_REQUESTS } from './common/constants/exceptions';
import {
  APP_DESCRIPTION,
  APP_NAME,
  APP_VERSION,
} from './common/constants/general';

async function bootstrap() {
  // -- App Instantiation
  const app = await NestFactory.create(AppModule);

  // -- Cors setup
  app.enableCors({
    origin: true, // Specify the allowed origins. In production: I should specify a whitelist
    // Find more configuration options here: https://github.com/expressjs/cors#configuration-options
  });

  // -- Helmet: Sets up basic security headers.
  app.use(helmet());

  // -- Increase the maximum request body size
  app.use(json({ limit: '50mb' }));

  // -- Rate limiting: Limits the number of requests from the same IP in a period of time.
  // -- More at: https://www.npmjs.com/package/express-rate-limit
  app.use(
    rateLimit({
      windowMs: process.env.NODE_ENV === 'staging' ? 1 : 10 * 60 * 1000, // 10 minutes
      max: 1000, // Limit each IP to 100 requests per 10 minutes
      standardHeaders: true, // Return rate limit info in the `RateLimit-*` headers
      legacyHeaders: false, // Disable the `X-RateLimit-*` headers,
      skipSuccessfulRequests: false, // -- The counting will skip all successful requests and just count the errors. Instead of removing rate-limiting, it's better to set this to true to limit the number of times a request fails. Can help prevent against brute-force attacks
      message: { message: E_TOO_MANY_REQUESTS, statusCode: 403 },
    }),
  );

  // -- Validation : Based on class-validator & class-transformer. They validate based on decorators.
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      transform: true,
      transformOptions: {
        enableImplicitConversion: true,
      },
    }),
  );

  // -- Swagger setup
  if (process.env.NODE_ENV === 'development') {
    const config = new DocumentBuilder()
      .setTitle(APP_NAME)
      .setDescription(APP_DESCRIPTION)
      .setVersion(APP_VERSION)
      .addBearerAuth() // -- The API will use Bearer Authentication for both user & main-dashboard
      .build();
    const document = SwaggerModule.createDocument(app, config);
    SwaggerModule.setup('docs', app, document);
  }

  // -- Start listening
  const APP_PORT = process.env.PORT ? parseInt(process.env.PORT) : 3000;
  await app.listen(APP_PORT);
  console.log(`App started listening at http://localhost:${APP_PORT}`);
}
bootstrap();
