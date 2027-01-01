import { Controller, Get, Req, UnauthorizedException } from '@nestjs/common';
import { fromNodeHeaders } from 'better-auth/node';
import type { Request } from 'express';
import { AuthService } from '../auth/auth.service.js';


@Controller('me')
export class MeController {
    constructor(private readonly authService: AuthService){}

    @Get()
    async getMe(@Req() request: Request){
        const session=await this.authService.auth.api.getSession({
            headers: fromNodeHeaders(request.headers),
        });

        if(!session){
            throw new UnauthorizedException();
        }

        return { name: session.user.name, email: session.user.email };
    }
}
