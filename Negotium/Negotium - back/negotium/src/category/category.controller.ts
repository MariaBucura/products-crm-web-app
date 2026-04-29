import { Body, Controller, Get, Post, UseGuards } from '@nestjs/common';
import { CategoryService } from './category.service';
import { AddCategoryDto } from './dto/AddCategoryDto';
import { JwtGuard } from 'src/auth/guard';
import { AdminGuard } from 'src/auth/guard/admin.guard';

@UseGuards(JwtGuard)
@Controller('category')
export class CategoryController {
    constructor(private categoryService: CategoryService){}

    @UseGuards(AdminGuard)
    @Post()
    addCategory(@Body() dto: AddCategoryDto){
        return this.categoryService.addCategory(dto);
    }

    @Get()
    getCategories(){
        return this.categoryService.getCategories();
    }

}
