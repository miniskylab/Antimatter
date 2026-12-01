import {ButtonStyle} from "@miniskylab/antimatter-button";
import {WithoutStyle} from "@miniskylab/antimatter-framework";
import {IconStyle} from "@miniskylab/antimatter-icon";
import {TextStyle} from "@miniskylab/antimatter-text";
import {ViewStyle} from "@miniskylab/antimatter-view";
import {ConsentFormProps} from "./props";

export type ConsentFormStyle = (consentFormProps: WithoutStyle<ConsentFormProps>) => {
    Root: ViewStyle;
    FormLogo: IconStyle;
    FormTitle: TextStyle;
    FormSubtitle: TextStyle;
    PermissionRequestList: ViewStyle;
    PermissionRequestListTitle: TextStyle;
    PermissionRequestItem: ViewStyle;
    PermissionRequestIcon: IconStyle;
    PermissionRequestTitleContainer: ViewStyle;
    PermissionRequestTitle: TextStyle;
    PermissionRequestDescription: TextStyle;
    AcceptButton: ButtonStyle;
    DenyButton: ButtonStyle;
};
