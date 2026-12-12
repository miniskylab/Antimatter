import {ComponentProps, IsDefined, IsNotEmpty, IsNumber, IsString, Max, Min} from "@miniskylab/antimatter-framework";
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
    readonly sectionLegendMainLabel?: string;


    @IsNotEmpty()
    @IsString()
    @IsOptional()
    readonly sectionLegendSubLabel?: string;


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


    @Min(0)
    @Max(1)
    @IsNumber()
    @IsOptional()
    readonly progressBarValue?: number;
}
