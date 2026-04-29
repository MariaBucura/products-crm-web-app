import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { PrismaClient } from 'prisma/generated/client';
import { PrismaPg } from '@prisma/adapter-pg';


@Injectable()
export class PrismaService extends PrismaClient{
     constructor(config: ConfigService){
        const connectionString = `${config.get('DATABASE_URL')}`
        const adapter = new PrismaPg({connectionString});
        super({adapter})
    }

    cleanDB(){
        return this.$transaction([
            this.user.deleteMany(),
            this.product.deleteMany(),
            this.type.deleteMany(),
            this.category.deleteMany(),
            this.location.deleteMany(),
            this.inventory.deleteMany(),
            this.inventoryItem.deleteMany(),
            this.stockMovement.deleteMany()
            
        ])
    }
}
