import {ComponentProps, IsDefined, IsNotEmpty, IsNumber, IsString} from "@miniskylab/antimatter-framework";
import {IsOptional} from "class-validator";
import {type Style} from "./style";

export class Props extends ComponentProps<Style>
{
    @IsNotEmpty()
    @IsString()
    @IsDefined()
    readonly section1Label: string;


    @IsNotEmpty()
    @IsString()
    @IsDefined()
    readonly section1MainValue: string;


    @IsNotEmpty()
    @IsString()
    @IsOptional()
    readonly section1SubValue?: string;


    @IsNotEmpty()
    @IsString()
    @IsOptional()
    readonly sectionBridgeMainLabel?: string;


    @IsNotEmpty()
    @IsString()
    @IsOptional()
    readonly sectionBridgeSubLabel?: string;


    @IsNotEmpty()
    @IsString()
    @IsDefined()
    readonly section2Label: string;


    @IsNotEmpty()
    @IsString()
    @IsDefined()
    readonly section2MainValue: string;


    @IsNotEmpty()
    @IsString()
    @IsOptional()
    readonly section2SubValue?: string;


    @IsNumber()
    @IsOptional()
    readonly progressBarValue?: number;
}
