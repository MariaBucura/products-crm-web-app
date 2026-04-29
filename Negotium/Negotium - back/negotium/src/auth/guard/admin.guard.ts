import { CanActivate, ExecutionContext, Injectable } from "@nestjs/common";
import { Request } from "express";
import { Observable } from "rxjs";

@Injectable()
export class AdminGuard implements CanActivate{
    canActivate(context: ExecutionContext) : boolean | Promise<boolean> | Observable<boolean>{
        const request = context.switchToHttp().getRequest();

        if(!request.user){
            return false;
        }


        if(request.user.role == "ADMIN"){
            return true;
        }

        return false;
    }

    
}