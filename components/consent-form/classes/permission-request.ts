import {IsDefined, IsEnum, IsNotEmpty, IsString} from "@miniskylab/antimatter-framework";
import {DefaultIconSet} from "@miniskylab/antimatter-typography";
import {IsOptional} from "class-validator";

export class PermissionRequest
{
    @IsEnum(DefaultIconSet)
    @IsOptional()
    readonly icon?: DefaultIconSet;


    @IsNotEmpty()
    @IsString()
    @IsDefined()
    readonly title: string;


    @IsNotEmpty()
    @IsString()
    @IsDefined()
    readonly description: string;
}
