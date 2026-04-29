import { BadRequestException, Injectable } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { CreateStockMovementDto } from './dto/CreateStockMovementDto';

@Injectable()
export class StockMovementService {
    constructor(private prisma: PrismaService) { }

    async createStockMovement(dto: CreateStockMovementDto) {
        try {
            if (!dto.FromInventoryId && !dto.ToInventoryId) {
                throw new BadRequestException("At least one inventory field must be specified");
            }

            const product = await this.prisma.product.findUnique({
                where: {
                    id: dto.ProductId
                }
            });

            if (!product) {
                throw new BadRequestException("Product not found");
            }

            if (dto.FromInventoryId) {
                const fromInventory = await this.prisma.inventory.findUnique({
                    where: {
                        id: dto.FromInventoryId
                    }
                });

                if (!fromInventory) {
                    throw new BadRequestException("Inventory not found");
                }



            }

            if (dto.ToInventoryId) {
                const toInventory = await this.prisma.inventory.findUnique({
                    where: {
                        id: dto.ToInventoryId
                    }
                });

                if (!toInventory) {
                    throw new BadRequestException("To Inventory not found");
                }

                if(!toInventory.categories.includes(product.categoryName)){
                    throw new BadRequestException("this product type cannot be sent to the specified inventory");
                }

            }

            const stockMovement = await this.prisma.stockMovement.create({
                data: {
                    fromInventoryId: dto.FromInventoryId,
                    toInventoryId: dto.ToInventoryId,
                    productId: dto.ProductId,
                    quantity: dto.Quantity,
                    type: dto.Type
                }
            });

            if (dto.ToInventoryId) {
                const inventoryItem = await this.prisma.inventoryItem.findUnique({
                    where: {
                        inventoryId_productId: {
                            inventoryId: dto.ToInventoryId,
                            productId: dto.ProductId
                        }
                    }
                });

                if (inventoryItem) {
                    var newQuantity = inventoryItem.quantity + dto.Quantity;
                    await this.prisma.inventoryItem.update({
                        where: {
                            inventoryId_productId: {
                                inventoryId: dto.ToInventoryId,
                                productId: dto.ProductId
                            }
                        }, data: {
                            quantity: newQuantity
                        }
                    });
                } else {
                    await this.prisma.inventoryItem.create({
                        data: {
                            inventoryId: dto.ToInventoryId,
                            productId: dto.ProductId,
                            quantity: dto.Quantity
                        }
                    })
                }
            }

            if (dto.FromInventoryId) {
                const fromInventoryItem = await this.prisma.inventoryItem.findUnique({
                    where: {
                        inventoryId_productId: {
                            inventoryId: dto.FromInventoryId,
                            productId: dto.ProductId
                        }
                    }
                });

                if (!fromInventoryItem) {
                    throw new BadRequestException("From inventory not found")
                }

                var newFromQuantity = fromInventoryItem.quantity - dto.Quantity;

                await this.prisma.inventoryItem.update({
                    where: {
                        inventoryId_productId: {
                            inventoryId: dto.FromInventoryId,
                            productId: dto.ProductId
                        }
                    }, data: {
                        quantity: newFromQuantity < 0 ? 0 : newFromQuantity
                    }
                })
            }

            return stockMovement;

        } catch (err) {
            throw err;
        }
    }
}
