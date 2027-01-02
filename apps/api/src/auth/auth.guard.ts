import { CanActivate, ExecutionContext, Injectable, UnauthorizedException } from "@nestjs/common";
import { fromNodeHeaders } from "better-auth/node";
import type { Request } from "express";
import { AuthService } from "./auth.service.js";

export type AuthUser = AuthService['auth']['$Infer']['Session']['user'];
export type AuthRequest = Request & {user: AuthUser};

@Injectable()
export class AuthGuard implements CanActivate{
    constructor (private readonly authService: AuthService){}

    async canActivate(context: ExecutionContext):Promise<boolean> {
        const request = context.switchToHttp().getRequest<AuthRequest>();

        const session = await this.authService.auth.api.getSession({
            headers: fromNodeHeaders(request.headers),
        });

        if(!session){
            throw new UnauthorizedException();
        }

        request.user = session.user;
        return true;
    }
}