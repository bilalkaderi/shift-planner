import { Module } from '@nestjs/common';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { PrismaService } from './prisma/prisma.service.js';
import { HealthController } from './health/health.controller.js';
import { AuthService } from './auth/auth.service.js';
import { MeController } from './me/me.controller.js';

@Module({
  imports: [],
  controllers: [AppController, HealthController, MeController],
  providers: [AppService, PrismaService, AuthService],
})
export class AppModule {}
