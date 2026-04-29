import { Body, Controller, Delete, Get, Param, ParseIntPipe, Post, UseGuards } from '@nestjs/common';
import { InventoryService } from './inventory.service';
import { CreateInventoryDto } from './dto/CreateInventoryDto';
import { JwtGuard } from 'src/auth/guard';
import { AdminGuard } from 'src/auth/guard/admin.guard';

@UseGuards(JwtGuard)
@Controller('inventory')
export class InventoryController {
    constructor(private inventoryService: InventoryService){}

    @UseGuards(AdminGuard)
    @Post()
    createInventory(@Body() dto: CreateInventoryDto){
        return this.inventoryService.createInventory(dto);
    }

    @Get(':id')
    getInventoryById(@Param('id', ParseIntPipe) inventoryId: number){
        return this.inventoryService.getInventoryById(inventoryId);
    }

    @Get()
    getInventories(){
        return this.inventoryService.getInventories();
    }

    @UseGuards(AdminGuard)
    @Delete(':id')
    deleteInventoryById(@Param('id', ParseIntPipe) inventoryId: number){
        return this.inventoryService.deleteInventoryById(inventoryId);
    }
}
