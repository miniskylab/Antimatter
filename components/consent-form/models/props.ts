import {ButtonProps} from "@miniskylab/antimatter-button";
import {ComponentName, ComponentProps, IsDefined, IsEnum, IsNotEmpty, IsString} from "@miniskylab/antimatter-framework";
import {DefaultIconSet} from "@miniskylab/antimatter-typography";
import {Type} from "class-transformer";
import {ValidateNested} from "class-validator";
import {PermissionRequest} from "../classes";
import type {ConsentButton} from "../types";
import {type ConsentFormStyle} from "./style";

@ComponentName("Consent Form")
export class ConsentFormProps extends ComponentProps<ConsentFormStyle>
{
    /**
     * Specify the icon that will be inscribed onto the consent form.
     *
     * @type DefaultIconSet
     */
    @IsEnum(DefaultIconSet)
    @IsDefined()
    readonly formLogo: DefaultIconSet;


    /**
     * Specify the text that succinctly describes the consent form.
     */
    @IsNotEmpty()
    @IsString()
    @IsDefined()
    readonly formTitle: string;


    /**
     * Specify the text that clarifies or provides context to the title.
     */
    @IsNotEmpty()
    @IsString()
    @IsDefined()
    readonly formSubtitle: string;


    /**
     * Specify the text that succinctly describes the permission request list.
     */
    @IsNotEmpty()
    @IsString()
    @IsDefined()
    readonly permissionRequestListTitle: string;


    /**
     * Specify all permission requests.
     */
    @IsDefined()
    @ValidateNested({each: true})
    @Type(() => PermissionRequest)
    readonly permissionRequests: PermissionRequest[];


    /**
     * Specify the accept consent button.
     */
    @IsDefined()
    @ValidateNested()
    @Type(() => ButtonProps)
    readonly acceptButton: ConsentButton;


    /**
     * Specify the deny consent button.
     */
    @IsDefined()
    @ValidateNested()
    @Type(() => ButtonProps)
    readonly denyButton: ConsentButton;


    /**
     * Specify the piece of code that will be executed when users accept consent.
     */
    readonly onAccept?: () => void;


    /**
     * Specify the piece of code that will be executed when users deny consent.
     */
    readonly onDeny?: () => void;
}
