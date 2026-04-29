import { Body, Controller, Post, UseGuards } from '@nestjs/common';
import { StockMovementService } from './stock-movement.service';
import { CreateStockMovementDto } from './dto/CreateStockMovementDto';
import { JwtGuard } from 'src/auth/guard';

@UseGuards(JwtGuard)
@Controller('stock-movement')
export class StockMovementController {
    constructor(private stockMovementService: StockMovementService){}

    @Post()
    createStockMovement(@Body() dto: CreateStockMovementDto){
        return this.stockMovementService.createStockMovement(dto);
    }
}
