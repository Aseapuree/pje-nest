import { Body, Controller, Get, InternalServerErrorException, Param, Post } from '@nestjs/common';
import { CreateUserDto } from 'src/user/dto';
import { UserService } from 'src/user/services/user/user.service';

@Controller('users')
export class UserController {


    constructor(
        private userService: UserService
    ){}

    
    @Get()
    async getUserAll(){
        try {
            const users = await this.userService.getUserAll();
            return users;
        } catch (error) {
            throw new InternalServerErrorException('Error en el servidor.')
        }
    }

    @Get("/:id")
    async getUSerById(@Param('id') id:number){
        try {
            const user = await this.userService.getUserById(id);
            return user;
            
        } catch (error) {
            throw new InternalServerErrorException('Erro en el servidor.')
        }
    }





}
