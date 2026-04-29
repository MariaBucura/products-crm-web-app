import { IsArray, IsNotEmpty, IsNumber, IsOptional, IsString } from "class-validator"

export class CreateInventoryDto{

    @IsString()
    @IsNotEmpty()
    Name: string

    @IsNumber()
    @IsNotEmpty()
    LocationId: number

    @IsArray()
    @IsOptional()
    Categories?: string[]

}