import 'dotenv/config';
import { NestFactory } from '@nestjs/core';
import type { NestExpressApplication } from '@nestjs/platform-express';
import { toNodeHandler } from 'better-auth/node';
import { AppModule } from './app.module.js';
import { AuthService } from './auth/auth.service.js';

async function bootstrap() {
  const app = await NestFactory.create<NestExpressApplication>(AppModule);
  app.setGlobalPrefix('api');
  app.use('/api/auth', toNodeHandler(app.get(AuthService).auth));
  await app.listen(process.env.PORT ?? 3001);
}
void bootstrap();
