import { Body, Controller, Delete, Get, NotFoundException, Param, Post, Put } from '@nestjs/common';
import { ProductService } from '../services/product.service';
import { CreateProductDto, UpdateProductDto } from '../dto';
import { identity } from 'rxjs';

@Controller('products')
export class ProductController {

    constructor(
        private productService:ProductService
    ){}

    @Get()
    async getAllProducts(){
        const products= await this.productService.getAllProducts();
        return products;
    }

    @Get(':id')
    //Opcion 1, definimos directamente el parametro a recibir 
    //async getProductById(@Param('id') id){ 
    //Opcion 2
    async getProductById(@Param() params){
        const id=params.id;
        const product= await this.productService.getProductById(id);
        if(!product){
            throw new NotFoundException('Product not found'); 
        }
        return product;
    }


    @Post()
    async postProduct(@Body() createProductDto:CreateProductDto){
        const product = await this.productService.postProduct(createProductDto);
        return product;
    }

    @Put(':id')
    async putProduct(@Param('id') id, @Body() updateProductDto:UpdateProductDto){
        const product = await this.productService.putProduct(id,updateProductDto);
        if(!product){
            throw new NotFoundException('Product not found.');
        }
        return product;
    }

    @Delete(':id')
    async deleteProduct(@Param('id') id:number ){
        const result = await this.productService.deleteProduct(id);
        console.log(result)
        if(!result){
            throw new NotFoundException('Product not found.')
        }
        return null;
    }
}
