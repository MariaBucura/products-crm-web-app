import { IsOptional, IsString } from "class-validator"

export class EditLocationDto{

    @IsString()
    @IsOptional()
    Name?: string

    @IsString()
    @IsOptional()
    Country?: string

    @IsString()
    @IsOptional()
    City?: string

    @IsString()
    @IsOptional()
    Street?: string
}