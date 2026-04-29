import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { CreateInventoryDto } from './dto/CreateInventoryDto';

@Injectable()
export class InventoryService {
    constructor(private prisma: PrismaService){}

    async createInventory(dto: CreateInventoryDto){
        try{
            const location = await this.prisma.location.findUnique({
                where: {
                    id: dto.LocationId
                }
            });

            if(!location){
                throw new BadRequestException("Location with this id not found");
            }

            if(dto.Categories){
                const categories = await this.prisma.category.findMany();

                var i = 0;

                var categoryNames: string[] = [];

                while(i < categories.length){
                    categoryNames.push(categories[i].name);
                    i++;
                }

                const length = dto.Categories.length;
                var found = true;
                for(var j = 0; j < length; j++){
                    if(!categoryNames.includes(dto.Categories[j])){
                        found = false;
                    }
                }

                if(!found){
                    throw new BadRequestException("One or more category names are invalid");
                }
            }

            const inventory = await this.prisma.inventory.create({
                data: {
                    name: dto.Name,
                    locationId: dto.LocationId,
                    categories: dto.Categories
                }
            });

            return inventory;
        }catch(err){
            throw err;
        }
    }

    async getInventories(){
        try{
            const inventories = await this.prisma.inventory.findMany();

            return inventories;
        }catch(err){
            throw err;
        }
    }

    async getInventoryById(inventoryId: number){
        try{
            const inventory = await this.prisma.inventory.findUnique({
                where: {
                    id: inventoryId
                }
            });

            return inventory;
        }catch(err){
            throw err;
        }
    }

    async deleteInventoryById(inventoryId: number){
        try{
            const inventory = await this.prisma.inventory.findUnique({
                where: {
                    id: inventoryId
                }
            });

            if(!inventory){
                throw new NotFoundException("Inventory not found");
            }

            return this.prisma.inventory.delete({
                where: {
                    id: inventoryId
                }
            })
        }catch(err){
            throw err;
        }
    }
}
