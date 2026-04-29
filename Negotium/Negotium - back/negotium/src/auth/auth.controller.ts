import { Body, Controller, HttpStatus, Post, Res } from '@nestjs/common';
import { AuthService } from './auth.service';
import { RegisterDto } from './dto/RegisterDto';
import type { Response } from 'express';
import { LoginUserDto } from './dto/LoginUserDto';

@Controller('auth')
export class AuthController {
    constructor(private authService: AuthService){}

    @Post('register')
    async register(@Body() dto: RegisterDto, @Res({passthrough: true}) response: Response){
        const token = await this.authService.register(dto);
        response.cookie("token", token, {
            httpOnly: true,
            secure: false
        }).send("Register successful");
    }

    @Post('login')
    async login(@Body() dto: LoginUserDto, @Res({passthrough: true}) response: Response){
        const token = await this.authService.login(dto);
        response.cookie("token", token).send("Login successful");
    }
}
