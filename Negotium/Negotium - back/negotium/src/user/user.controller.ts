import { Body, Controller, Delete, Get, Param, ParseIntPipe, Patch, UseGuards } from '@nestjs/common';
import type { User } from 'prisma/generated/client';
import { GetUser } from 'src/auth/decorator';
import { JwtGuard } from 'src/auth/guard';
import { UserService } from './user.service';
import { EditUserDto } from './dto/EditUserDto';

@UseGuards(JwtGuard)
@Controller('user')
export class UserController {

    constructor(private userService: UserService){}

    @Get('me')
    getUser(@GetUser() user: User){
        return user;
    }

    @Get('all')
    getUsers(){
        return this.userService.getUsers();
    }

    @Get(':id')
    getUserbyId(@Param('id', ParseIntPipe) userId){
        return this.userService.getUserById(userId);
    }

    @Patch(':id')
    editUserById(@Param('id', ParseIntPipe) userId, @Body() dto: EditUserDto){
        return this.userService.editUserById(userId, dto);
    }

    @Delete(':id')
    deleteUserById(@Param('id', ParseIntPipe) userId){
        return this.userService.deleteUserById(userId);
    }

}
