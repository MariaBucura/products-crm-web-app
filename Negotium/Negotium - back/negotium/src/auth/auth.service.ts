import { BadRequestException, ForbiddenException, Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { RegisterDto } from './dto/RegisterDto';
import * as argon from "argon2"
import { ConfigService } from '@nestjs/config';
import { JwtService } from '@nestjs/jwt';
import { LoginUserDto } from './dto/LoginUserDto';
import { NotFoundError } from 'rxjs';

@Injectable()
export class AuthService {
    constructor(private prisma: PrismaService, private config: ConfigService, private jwt: JwtService){}

    async register(dto: RegisterDto){
        if(dto.password != dto.confirmPassword){
            throw new ForbiddenException("Passwords must match");
        }
        const hash = await argon.hash(dto.password);
        try{
            const user = await this.prisma.user.create({
                data: {
                    email: dto.email,
                    hash: hash
                }, select: {
                    id: true,
                    email: true,
                    role: true
                }
            });

            return this.signToken(user.id, user.email, user.role);
        }catch(err){
            throw err;
        }
    }

    async login(dto: LoginUserDto){
        try{
            const user = await this.prisma.user.findUnique({
                where: {
                    email: dto.email
                }
            })

            if(!user){
                throw new NotFoundException("no user with this email");
            }

            const match = await argon.verify(user.hash, dto.password);

            if(!match){
                throw new BadRequestException("passwords do not match");
            }
            
            return this.signToken(user.id, user.email, user.role);
            
        }catch(err){
            throw err;
        }
    }

    async signToken(userId: number, email: string, role: string): Promise<string>{
        const payload = {
            sub: userId,
            email,
            role
        }

        const secret = this.config.get("JWT_SECRET");

        const token = await this.jwt.signAsync(payload, {
            expiresIn: '1000000s',
            secret: secret
        });

        return token
    }

}
