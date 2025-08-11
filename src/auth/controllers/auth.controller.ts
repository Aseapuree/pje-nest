import { Body, Controller, InternalServerErrorException, Post } from '@nestjs/common';
import { RegisterUserDto } from '../dto/register.dto';
import { AuthService } from '../services/auth.service';
import { LoginDto } from '../dto/login.dto';

@Controller('auth')
export class AuthController {


    constructor(
        private authService: AuthService
    ){}

    @Post()
    async postCreateUser(@Body() userCreate:RegisterUserDto){
        
        try{
            const user = this.authService.postRegister(userCreate);
            return user;
        }catch(error){
            throw new InternalServerErrorException('Error en el servidor');
        }
    }


    @Post("/login")
    async postLoginUser(@Body() userLogin:LoginDto){
        try {
            const result= await this.authService.postLogin(userLogin);
            return result;
        } catch (error) {
            throw new InternalServerErrorException('Error en el servidor, '+error)
        }
    }

}
