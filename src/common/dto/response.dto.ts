export class ResponseDto<T>{

    constructor(params: Partial<ResponseDto<T>>) {
        Object.assign(this, params);
    }
    
    code:number;
    message:string;
    data?:T;
    errors?:string[];
}