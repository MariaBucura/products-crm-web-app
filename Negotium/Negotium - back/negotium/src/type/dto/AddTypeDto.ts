import { IsNotEmpty, IsString } from "class-validator"

export class AddTypeDto {

    @IsString()
    @IsNotEmpty()
    Name: string

    @IsString()
    @IsNotEmpty()
    TypeCode: string

    @IsString()
    @IsNotEmpty()
    CategoryCode: string
}