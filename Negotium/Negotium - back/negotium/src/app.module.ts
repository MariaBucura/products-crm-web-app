import { Module } from '@nestjs/common';
import { AuthController } from './auth/auth.controller';
import { AuthService } from './auth/auth.service';
import { PrismaService } from './prisma/prisma.service';
import { PrismaModule } from './prisma/prisma.module';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { AuthModule } from './auth/auth.module';
import { JwtService } from '@nestjs/jwt';
import { UserModule } from './user/user.module';
import { ProductModule } from './product/product.module';
import { CategoryModule } from './category/category.module';
import { TypeModule } from './type/type.module';
import { LocationModule } from './location/location.module';
import { InventoryModule } from './inventory/inventory.module';
import { StockMovementModule } from './stock-movement/stock-movement.module';
import { ServeStaticModule } from '@nestjs/serve-static';
import { join } from 'path';

console.log('path: ' + join(__dirname, '..', '..', 'uploads')); 

@Module({
  imports: [ServeStaticModule.forRoot({rootPath: join(__dirname, '..', '..', 'uploads'), serveRoot: '/uploads/'}), ConfigModule.forRoot({isGlobal: true}), PrismaModule, AuthModule, UserModule, ProductModule, CategoryModule, TypeModule, LocationModule, InventoryModule, StockMovementModule],
  controllers: [AuthController],
  providers: [AuthService, PrismaService, JwtService, ConfigService], 
})
export class AppModule {}
