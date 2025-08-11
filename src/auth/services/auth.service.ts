import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { User } from 'src/user/entities/user.entity';
import { Repository } from 'typeorm';
import { RegisterUserDto } from '../dto/register.dto';
import { ResponseDto } from 'src/common/dto/response.dto';
import { UserDto } from 'src/user/dto';
import * as bcrypt from 'bcrypt';
import { plainToInstance } from 'class-transformer';
import { LoginDto } from '../dto/login.dto';

@Injectable()
export class AuthService {

    constructor(
        @InjectRepository(User)
        private authRepository:Repository<User>

    ){}


    async postRegister(registerUser:RegisterUserDto):Promise<ResponseDto<UserDto>>{

        try{
        const userExists = await this.authRepository.findOne( { where: { email: registerUser.email } } );
        if(userExists) return {
            code: 400,
            message: "Usuario ya existe con ese correo"
        };

        registerUser.password= await bcrypt.hash(registerUser.password,10);
        const userCreate= this.authRepository.create(registerUser);
        userCreate.created_at=new Date();
        const user = await this.authRepository.save(userCreate);
        return {
            code: 200,
            message: "Usuario creado correctamente.",
            data: plainToInstance( UserDto, user, { excludeExtraneousValues:true } )
            }
        }catch(error){
            return {
                code: 500,
                message: "Error interno en el servidor.",
                errors: [error]
            };
        }
    }


    async postLogin(loginDto:LoginDto):Promise<ResponseDto<UserDto>>{
        const user = await this.authRepository.findOne({where:{email:loginDto.email}});
        if(!user) return {
            code:400,
            message:"Usuario no encontrado.",
        }
        const match= await bcrypt.compare(loginDto.password,user.password);
        if(!match) return {
            code:403,
            message:"Credenciales incorrrectas.",
        };

        return {
            code:200,
            message:"Inicio de sesion satisfactorio."
        }
    }

}
