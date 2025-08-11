import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Product } from '../entities/product.entity';
import { Repository } from 'typeorm';
import { ProductDto, UpdateProductDto,CreateProductDto} from '../dto/index';


@Injectable()
export class ProductService {

    constructor(
        @InjectRepository(Product)
        private productRepository:Repository<Product>  
    ){}

    async getAllProducts():Promise<ProductDto[]>{
        const products:ProductDto[] = await this.productRepository.find();
        return products;
    }

    async getProductById(id:number):Promise<ProductDto | null>{
        const product:ProductDto |null = await this.productRepository.findOne( { where: { id } } );
        return product;
    }

    async postProduct(createProductDto:CreateProductDto):Promise<ProductDto>{
        const newProduct = this.productRepository.create(createProductDto);//Valida que lo que se pase sea todo lo que necesita para crear una entidad
        const product= await this.productRepository.save(newProduct);
        return product;
    }

    async putProduct(id:number,updateProductDto:UpdateProductDto):Promise<ProductDto | null>{
        //OPTION 1
        // const product = this.productRepository.create(updateProductDto);
        // const result = await this.productRepository.update({id:id},product);
        // if(!result.affected){
        //     return null;
        // }
        // return await this.getProductById(id);

        //OPTION 2
        const updateProduct= await this.getProductById(id);
        if(!updateProduct){
            return null;
        }

        Object.assign(updateProduct,updateProductDto);
        const product = await this.productRepository.save(updateProduct);
        return product;
    }

    async deleteProduct(id:number):Promise<Boolean>{
        const result = await this.productRepository.delete({id:id});
        return (result.affected ?? 0) > 0;

    }
}
