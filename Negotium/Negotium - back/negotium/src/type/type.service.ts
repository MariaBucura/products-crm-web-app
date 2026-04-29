import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { AddTypeDto } from './dto/AddTypeDto';

@Injectable()
export class TypeService {
    constructor(private prisma: PrismaService){}

    async addType(dto: AddTypeDto){
        try{

            const category = await this.prisma.category.findUnique({
                where: {
                    categoryCode: dto.CategoryCode
                }
            })

            if(!category){
                throw new NotFoundException("category code not found");
            }

            const type = await this.prisma.type.create({
                data: {
                    name: dto.Name,
                    typeCode: dto.TypeCode,
                    categoryCode: dto.CategoryCode
                }
            });

            return type;
        }catch(err){
            throw err;
        }
    }

    async getTypes(){
        try{
            const types = await this.prisma.type.findMany();
            return types;
        }catch(err){
            throw err;
        }
    }
}
