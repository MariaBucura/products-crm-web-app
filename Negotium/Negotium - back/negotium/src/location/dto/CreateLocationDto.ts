import { IsNotEmpty, IsString } from "class-validator"

export class CreateLocationDto {

    @IsString()
    @IsNotEmpty()
    Name: string

    @IsString()
    @IsNotEmpty()
    Country: string

    @IsString()
    @IsNotEmpty()
    City: string

    @IsString()
    @IsNotEmpty()
    Street: string
    
}