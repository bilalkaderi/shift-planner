import { Controller, Get } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';

@Controller('health')
export class HealthController {
    constructor (private readonly prisma: PrismaService) {}

    @Get()
    async check() {
        const businesses = await this.prisma.business.count();
        return {database: 'ok', businesses};
    }
}
