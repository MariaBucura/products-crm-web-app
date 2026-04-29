import { IsNotEmpty, IsString } from "class-validator"

export class AddCategoryDto {

    @IsString()
    @IsNotEmpty()
    Name: string

    @IsString()
    @IsNotEmpty()
    CategoryCode: string
}