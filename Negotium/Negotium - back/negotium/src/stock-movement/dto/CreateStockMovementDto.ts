import { IsNotEmpty, IsNumber, IsOptional, IsString } from "class-validator"
import { MovementType } from "prisma/generated/enums"

export class CreateStockMovementDto{

    @IsNumber()
    @IsOptional()
    FromInventoryId?: number

    @IsNumber()
    @IsOptional()
    ToInventoryId?: number

    @IsNumber()
    @IsNotEmpty()
    ProductId: number

    @IsNumber()
    @IsNotEmpty()
    Quantity: number
    
    @IsNotEmpty()
    Type: MovementType
}