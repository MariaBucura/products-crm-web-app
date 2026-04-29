import { IsArray, IsNotEmpty, IsNumber, IsString } from "class-validator"

export class AddProductDto {

    @IsString()
    @IsNotEmpty()
    Name: string

    @IsString()
    @IsNotEmpty()
    Description: string

    @IsString()
    @IsNotEmpty()
    Category: string

    @IsString()
    @IsNotEmpty()
    Type: string

    @IsNumber()
    @IsNotEmpty()
    CostPrice: number

    @IsNumber()
    @IsNotEmpty()
    Markup: number

    @IsArray()
    Files: Express.Multer.File[]
}