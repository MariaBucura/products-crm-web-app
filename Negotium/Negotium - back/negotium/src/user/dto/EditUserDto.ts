import { IsEmail, IsNotEmpty, IsOptional, IsString } from "class-validator"
import { Role } from "prisma/generated/enums"

export class EditUserDto {

    @IsEmail()
    @IsOptional()
    email?: string

    @IsString()
    @IsOptional()
    firstName?: string

    @IsString()
    @IsOptional()
    lastName?: string

    @IsOptional()
    role?: Role

    
}