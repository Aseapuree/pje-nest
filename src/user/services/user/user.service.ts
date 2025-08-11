import { Injectable, InternalServerErrorException, Logger } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { CreateUserDto, UpdateUserDto, UserDto } from 'src/user/dto/index';
import { User } from 'src/user/entities/user.entity';
import { Repository } from 'typeorm';
import bcrypt  from 'bcrypt'
import { plainToInstance } from 'class-transformer';
import { ResponseDto } from 'src/common/dto/response.dto';

@Injectable()
export class UserService {

    constructor(
        @InjectRepository(User) 
        private userRepository:Repository<User>
    ){}

    async getUserById(id:number):Promise<ResponseDto<UserDto>>{ 
        try {        
            const user = await this.userRepository.findOne( { where: { id: id } } );
            return{
                code: 200,
                message: "Usuario obtenido correctamente",
                data: plainToInstance(UserDto,user,{excludeExtraneousValues:true})
            } 
        } catch (error) {
            return {
                code: 500,
                message: "Error interno en el servidor.",
                errors: [error]
            };
        }
    }

    async getUserAll():Promise<ResponseDto<UserDto[]>>{
        try {
            const users = await this.userRepository.find( { where: { deleted: 0 } } );
            return {
                code:200,
                message:"Usuarios obtenidos correctamente",
                data:plainToInstance( UserDto,users, { excludeExtraneousValues: true } )
            }
            
        } catch (error) {
            return {
                code:500,
                message:"Error interno del servidor.",
                errors:[error]
            };

        }
    }



    async updateUser(id:number,updateUserDto:UpdateUserDto):Promise<ResponseDto<UserDto>>{
        try {
            const userUpdate= await this.userRepository.findOne( { where: { id: id } } );
            if(!userUpdate) return {
                code:400,
                message:"No existe usuario."
            };

            Object.assign(userUpdate,updateUserDto);

            userUpdate.updated_at= new Date();
            const user= await this.userRepository.save(userUpdate);
            return {
                code:200,
                message:"Usuario actualizado correctamente",
                data: plainToInstance(UserDto, user,{excludeExtraneousValues:true})
            }
        } catch (error) {
            return {
                code: 500,
                message: "Error interno en el servidor.",
                errors: [error]
            };
        }
    }

    async deleteUser(id:number):Promise<ResponseDto<UserDto>>{
        try {
            const user= await this.userRepository.findOne( { where: { id:id } } );
            if(!user) return {
                code: 404,
                message:"No se encontro el usuario a eliminar.",
            };
            user.deleted =1;
            user.deleted_at=new Date();
            await this.userRepository.save(user);
            return {
                code:200,
                message:"Usuario eliminado con exito.",
            };
        } catch (error) {
            return {
                code: 500,
                message: "Error interno en el servidor.",
                errors: [error]
            };
        }
    }

}
