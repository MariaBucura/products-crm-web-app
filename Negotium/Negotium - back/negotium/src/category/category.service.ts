import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { AddCategoryDto } from './dto/AddCategoryDto';

@Injectable()
export class CategoryService {
    constructor(private prisma: PrismaService){}

    async addCategory(dto: AddCategoryDto){
        try{
            const category = await this.prisma.category.create({
                data: {
                    name: dto.Name,
                    categoryCode: dto.CategoryCode
                }
            });

            return category;
        }catch(err){
            throw err
        }
    }

    async getCategories(){
        try{
            const categories = await this.prisma.category.findMany();

            return categories;
        }catch(err){
            throw err;
        }
    }
}
