import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { AddProductDto } from './dto/AddProductDto';
import { EditProductDto } from './dto/EditProductDto';

@Injectable()
export class ProductService {
    constructor(private prisma: PrismaService){}

    async addProduct(dto: AddProductDto, files: Array<Express.Multer.File>){
        try{

            const category = await this.prisma.category.findUnique({
                where: {
                    name: dto.Category
                }
            })

            if(!category){
                throw new NotFoundException("Category not found");
            }

            const type = await  this.prisma.type.findUnique({
                where: {
                    name: dto.Type
                }
            });

            if(!type){
                throw new NotFoundException("Type not found");
            }

            var images: string[] = [];

            console.log(files);
            files.map(element => images.push(`http://localhost:8000/uploads/${element.filename}`));

            const salePrice = dto.CostPrice + (dto.CostPrice * (dto.Markup / 100));

            const product = await this.prisma.product.create({
                data: {
                    name: dto.Name,
                    categoryName: dto.Category,
                    typeName: dto.Type,
                    description: dto.Description,
                    markup: Number(dto.Markup),
                    costPrice: Number(dto.CostPrice),
                    salePrice: Number(salePrice),
                    images: images
                }
            });

            const SKU = category.categoryCode + "-" + type.typeCode + "-" + product.id;

            const productId = product.id;

            return await this.prisma.product.update({
                where: {
                    id: productId
                }, data: {
                    SKU: SKU,
                    status: "ACTIVE"
                }
            })
        }catch(err){
            throw err;
        }
    }

    async getProductById(productId: number){
        try{
            const product = await this.prisma.product.findUnique({
                where: {
                    id: productId
                }
            });

            return product;
        }catch(err){
            throw err;
        }
    }

    async getProductBySKU(SKU: string){
        try{
            const product = await this.prisma.product.findUnique({
                where: {
                    SKU: SKU
                }
            });

            return product;
        }catch(err){
            throw err;
        }
    }

    async editProductById(productId: number, dto: EditProductDto){
        try{
            const product = await this.prisma.product.findUnique({
                where: {
                    id: productId
                }
            });

            if(!product){
                throw new NotFoundException("Product not found");
            }

            return this.prisma.product.update({
                data: {
                    name: dto.Name,
                    description: dto.Description,
                    markup: dto.Markup,
                    costPrice: dto.CostPrice,
                    status: dto.Status
                }, where: {
                    id: productId
                }
            })
        }catch(err){
            throw err;
        }
    }

    async getProducts(){
        try{
            const products = await this.prisma.product.findMany();

            return products;
        }catch(err){
            throw err;
        }
    }

    async getProductsByCategory(categoryName: string){
        try{

            const category = await this.prisma.category.findUnique({
                where: {
                    name: categoryName
                }
            });

            if(!category){
                throw new NotFoundException("Category not found");
            }

            const products = await this.prisma.product.findMany({
                where: {
                    categoryName: categoryName
                }
            });

            return products;
        }catch(err){
            throw err;
        }
    }

    async getProductsByType(typeName: string){
        try{
            const type = await this.prisma.type.findUnique({
                where: {
                    name: typeName
                }
            });

            if(!type){
                throw new NotFoundException("Type not found");
            }

            const products = await this.prisma.product.findMany({
                where: {
                    typeName: typeName
                }
            });

            return products;

        }catch(err){
            throw err;
        }
    }

    async deleteProductById(productId: number){
        try{
            const product = await this.prisma.product.findUnique({
                where: {
                    id: productId
                }
            });

            if(!product){
                throw new NotFoundException("Product not found");
            }

            return this.prisma.product.delete({
                where: {
                    id: productId
                }
            });
        }catch(err){
            throw err;
        }
    }

}
