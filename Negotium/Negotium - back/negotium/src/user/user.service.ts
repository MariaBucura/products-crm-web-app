import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { EditUserDto } from './dto/EditUserDto';

@Injectable()
export class UserService {
    constructor(private prisma: PrismaService){
    }

    async getUsers(){
        try{
            const users = await this.prisma.user.findMany();
            return users;
        }catch(err){
            throw err;
        }
    }

    async getUserById(userId: number){
        try{
            const user = await this.prisma.user.findUnique({
                where: {
                    id: userId
                },
                select: {
                    id: true,
                    firstName: true,
                    lastName: true,
                    role: true
                }
            })

            if(!user){
                throw new NotFoundException("user not found");
            }

            return user;
        }catch(err){
            throw err;
        }
    }

    async editUserById(userId: number, dto: EditUserDto){
        try{

            const user = await this.prisma.user.findUnique({
                where: {
                    id: userId
                }
            });

            if(!user){
                throw new NotFoundException("user not found");
            }

            const userToUpdate = await this.prisma.user.update({
                where: {
                    id: userId
                },
                data: {
                    email: dto.email,
                    firstName: dto.firstName,
                    lastName: dto.lastName,
                    role: dto.role
                },
                select: {
                    id: true,
                    email: true,
                    firstName: true,
                    lastName: true,
                    role: true
                }
            });

            return userToUpdate;
        }catch(err){
            throw err
        }
    }

    async deleteUserById(userId: number){
        try{
            const user = await this.prisma.user.findUnique({
                where: {
                    id: userId
                }
            });

            if(!user){
                throw new NotFoundException("user not found");
            }

            return await this.prisma.user.delete({
                where: {
                    id: userId
                }
            })

        }catch(err){
            throw err
        }
    }
}
