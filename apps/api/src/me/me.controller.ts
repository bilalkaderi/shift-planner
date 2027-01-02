import { Controller, Get, UseGuards } from '@nestjs/common';
import { AuthGuard, type AuthUser } from '../auth/auth.guard.js';
import { CurrentUser } from '../auth/current-user.decorator.js';


@Controller('me')
@UseGuards(AuthGuard)
export class MeController {
    @Get()
    getMe(@CurrentUser() user: AuthUser){
        return { name: user.name, email: user.email };
    }
}
