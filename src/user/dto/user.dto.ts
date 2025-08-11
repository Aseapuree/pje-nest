import { Expose } from "class-transformer";
import { Timestamp } from "typeorm";

export class UserDto{
    @Expose()
    id:number;
    @Expose()
    username:string;
    @Expose()
    email:string;
    @Expose()
    phone:string;
    @Expose()
    created_at:Timestamp;

    updated_at: Timestamp;
    
    deleted: number;
    deleted_at:Timestamp;


}