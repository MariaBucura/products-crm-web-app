import { ConfigService } from "@nestjs/config";
import { PassportStrategy } from "@nestjs/passport";
import { ExtractJwt, Strategy } from "passport-jwt";
import { PrismaService } from "../../prisma/prisma.service";
import { Injectable } from "@nestjs/common";
import { Request } from "express";

@Injectable()
export class JwtStrategy extends PassportStrategy(
    Strategy,
    'jwt'
){
    constructor(config: ConfigService, private prisma: PrismaService){
        super({
            jwtFromRequest: ExtractJwt.fromExtractors([(req: Request) => 
            {
                return req?.cookies['token']
            }
            ]),
            secretOrKey: config.get<string>('JWT_SECRET')!
        });
        
    }

    async validate(payload: {sub: number, email: string}){
        const user = await this.prisma.user.findUnique({
            where: {
                id: payload.sub
            }
        });

        return user;
    }
}