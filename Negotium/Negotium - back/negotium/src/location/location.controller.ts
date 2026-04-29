import { Body, Controller, Delete, Get, Param, ParseIntPipe, Patch, Post, UseGuards } from '@nestjs/common';
import { LocationService } from './location.service';
import { CreateLocationDto } from './dto/CreateLocationDto';
import { EditLocationDto } from './dto/EditLocationDto';
import { JwtGuard } from 'src/auth/guard';
import { AdminGuard } from 'src/auth/guard/admin.guard';

@Controller('location')
@UseGuards(JwtGuard)
export class LocationController {
    constructor(private locationService: LocationService){}

    @UseGuards(AdminGuard)
    @Post()
    createLocation(@Body() dto: CreateLocationDto){
        return this.locationService.createLocation(dto);
    }

    @Get(':id')
    getLocationById(@Param('id', ParseIntPipe) locationId: number){
        return this.locationService.getLocationById(locationId);
    }

    @Get()
    getLocations(){
        return this.locationService.getLocations();
    }

    @UseGuards(AdminGuard)
    @Patch(':id')
    editLocationById(@Param('id', ParseIntPipe) locationID: number, @Body() dto: EditLocationDto){
        return this.locationService.editLocationById(locationID, dto);
    }

    @UseGuards(AdminGuard)
    @Delete(':id')
    deleteLocationById(@Param('id', ParseIntPipe) locationId: number){
        return this.locationService.deleteLocationById(locationId);
    }
}
