import { Column, Entity, PrimaryGeneratedColumn, Timestamp } from "typeorm";

@Entity('users')
export class User{

    @PrimaryGeneratedColumn()
    id:number;

    @Column({type:'varchar',length:100, nullable:false})
    username:string;

    @Column({type:'varchar',length:40})
    password:string;

    @Column({type:'varchar',length:150})
    email:string;

    @Column({type:'varchar',length:13})
    phone:string;

    @Column({type:'integer'})
    deleted: number;

    @Column({type:'timestamp'})
    deleted_at: Date;

    @Column({type:'timestamp'})
    created_at: Date;
    
    @Column({type:'timestamp'})
    updated_at: Date;

}