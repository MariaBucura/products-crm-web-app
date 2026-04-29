import { Body, Controller, Get, Post, UseGuards } from '@nestjs/common';
import { TypeService } from './type.service';
import { AddTypeDto } from './dto/AddTypeDto';
import { JwtGuard } from 'src/auth/guard';
import { AdminGuard } from 'src/auth/guard/admin.guard';

@UseGuards(JwtGuard)
@Controller('type')
export class TypeController {
    constructor(private typeService: TypeService){}

    @UseGuards(AdminGuard)
    @Post()
    addType(@Body() dto: AddTypeDto){
        return this.typeService.addType(dto);
    }

    @Get()
    getTypes(){
        return this.typeService.getTypes()
    }
}
