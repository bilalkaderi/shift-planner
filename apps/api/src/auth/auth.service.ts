import { Injectable } from '@nestjs/common';
import { betterAuth } from 'better-auth';
import { prismaAdapter } from 'better-auth/adapters/prisma';
import { PrismaService } from '../prisma/prisma.service.js';

function createAuth(prisma: PrismaService){
    return betterAuth({
        database: prismaAdapter(prisma, {provider: 'postgresql'}),
        emailAndPassword:{
            enabled: true,
            disableSignUp: process.env.NODE_ENV==='production',
        },
    });
}

@Injectable()
export class AuthService {
    readonly auth: ReturnType<typeof createAuth>;

    constructor(prisma: PrismaService){
        this.auth=createAuth(prisma);
    }
}
