import { Body, Controller, Delete, Get, Param, ParseIntPipe, Patch, Post, UploadedFiles, UseGuards, UseInterceptors } from '@nestjs/common';
import { ProductService } from './product.service';
import { AddProductDto } from './dto/AddProductDto';
import { EditProductDto } from './dto/EditProductDto';
import { AdminGuard } from 'src/auth/guard/admin.guard';
import { JwtGuard } from 'src/auth/guard';
import { FileInterceptor, FilesInterceptor } from '@nestjs/platform-express';
import { diskStorage } from 'multer';
import { extname } from 'path';

@UseGuards(JwtGuard)
@Controller('product')
export class ProductController {
    constructor(private productService: ProductService){}

    @UseGuards(AdminGuard)
    @Post()
    @UseInterceptors(FilesInterceptor('files', 20, {
        storage: diskStorage({
            destination: './uploads',
            filename: (req, file, cb) => {
                const name = Array(32).fill(null).map(() => (Math.round(Math.random() * 16)).toString(16)).join('');
                cb(null, `${name}${extname(file.originalname)}`)
            }
        })
    }))
    addProduct(@Body() dto: AddProductDto, @UploadedFiles() files: Express.Multer.File[]){
        return this.productService.addProduct(dto, files);
    }

    @Get(':id')
    getProductById(@Param('id', ParseIntPipe) productId: number){
        return this.productService.getProductById(productId);
    }

    @Get('get/:sku')
    getProductBySKU(@Param('sku') SKU: string){
        return this.productService.getProductBySKU(SKU);
    }

    @UseGuards(AdminGuard)
    @Patch(':id')
    editProductById(@Param('id', ParseIntPipe) productId, @Body() dto: EditProductDto){
        return this.productService.editProductById(productId, dto);
    }

    @Get()
    getProducts(){
        return this.productService.getProducts();
    }

    @Get('category/:category')
    getProductsByCategory(@Param('category') categoryName: string){
        return this.productService.getProductsByCategory(categoryName);
    }

    @Get('type/:type')
    getProductsByType(@Param('type') typeName: string){
        return this.productService.getProductsByType(typeName);
    }

    @UseGuards(AdminGuard)
    @Delete(':id')
    deleteProductById(@Param('id', ParseIntPipe) productId: number){
        return this.productService.deleteProductById(productId);
    }
    
}
