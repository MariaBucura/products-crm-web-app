import { IsNumber, IsOptional, IsString } from "class-validator"
import { Status } from "prisma/generated/enums"

export class EditProductDto {

    @IsString()
    @IsOptional()
    Name?: string

    @IsString()
    @IsOptional()
    Description?: string

    @IsOptional()
    Status?: Status

    @IsNumber()
    @IsOptional()
    CostPrice?: number

    @IsNumber()
    @IsOptional()
    Markup?: number


}