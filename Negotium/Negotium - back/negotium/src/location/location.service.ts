import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateLocationDto } from './dto/CreateLocationDto';
import { EditLocationDto } from './dto/EditLocationDto';
import { PrismaService } from 'src/prisma/prisma.service';

@Injectable()
export class LocationService {
    constructor(private prisma: PrismaService){}

    async createLocation(dto: CreateLocationDto){
        try{
            const location = await this.prisma.location.create({
                data: {
                    name: dto.Name,
                    country: dto.Country,
                    city: dto.City,
                    street: dto.Street
                }
                
            });


            return location;
        }catch(err){
            throw err;
        }
    }

    async getLocationById(locationId: number){
        try{
            const location = await this.prisma.location.findUnique({
                where: {
                    id: locationId
                }
            });

            return location;
        }catch(err){
            throw err;
        }
    }

    async getLocations(){
        try{
            const locations = await this.prisma.location.findMany();

            return locations;
        }catch(err){
            throw err;
        }
    }

    async editLocationById(locationId: number, dto: EditLocationDto){
        try{
            const location = await this.prisma.location.findUnique({
                where: {
                    id: locationId
                }
            });

            if(!location){
                throw new NotFoundException("Location not found");
            }

            return this.prisma.location.update({
                where: {
                    id: locationId
                },
                data: {
                    name: dto.Name,
                    country: dto.Country,
                    city: dto.City,
                    street: dto.Street
                }
            })
        }catch(err){

        }
    }

    async deleteLocationById(locationId: number){
        try{
            const location = await this.prisma.location.findUnique({
                where: {
                    id: locationId
                }
            });

            if(!location){
                throw new NotFoundException("Location not found");
            }

            return this.prisma.location.delete({
                where: {
                    id: locationId
                }
            });
        }catch(err){
            throw err;
        }
    }

}
