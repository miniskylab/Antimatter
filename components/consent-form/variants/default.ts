import {ButtonContextHook, type ButtonStyle, ButtonVariant} from "@miniskylab/antimatter-button";
import {Color} from "@miniskylab/antimatter-color-scheme";
import {type IconStyle, IconVariant} from "@miniskylab/antimatter-icon";
import {PressableContextHook, type PressableStyle} from "@miniskylab/antimatter-pressable";
import {type TextStyle, TextVariant} from "@miniskylab/antimatter-text";
import {type ViewStyle, ViewVariant} from "@miniskylab/antimatter-view";
import {type ConsentFormStyle} from "../models";

const ConsentForm__Root: ViewStyle = function (viewProps)
{
    return {
        ...ViewVariant.Default(viewProps),
        flexShrink: 1,
        flexDirection: "column",
        width: 450,
        minWidth: 300,
        maxWidth: 450,
        paddingTop: 30,
        paddingBottom: 25,
        paddingHorizontal: 30,
        borderRadius: 10,
        backgroundColor: Color.Background,
        shadowOffset: {width: 0, height: 10},
        shadowRadius: 20,
        shadowColor: Color.Black,
        shadowOpacity: 1
    };
};

const ConsentForm__FormLogo: IconStyle = function (iconProps)
{
    return {
        ...IconVariant.Default(iconProps),
        width: 80,
        height: 80,
        fontSize: 50,
        color: Color.Neutral,
        borderWidth: 4,
        borderStyle: "solid",
        borderColor: Color.Neutral,
        borderRadius: 40
    };
};

const ConsentForm__FormTitle: TextStyle = function (textProps)
{
    return {
        ...TextVariant.Default(textProps),
        height: 30,
        marginTop: 25,
        fontSize: 25,
        fontWeight: "bold",
        color: Color.White
    };
};

const ConsentForm__FormSubtitle: TextStyle = function (textProps)
{
    return {
        ...TextVariant.Default(textProps),
        lineHeight: 22,
        marginTop: 10,
        fontSize: 16,
        color: Color.Gray,
        textAlign: "justify"
    };
};

const ConsentForm__PermissionRequestList: ViewStyle = function (viewProps)
{
    return {
        ...ViewVariant.Default(viewProps),
        alignSelf: "stretch",
        alignItems: "flex-start",
        padding: 14,
        borderWidth: 1,
        borderStyle: "solid",
        borderColor: Color.Gray__a65,
        borderRadius: 8,
        marginTop: 20
    };
};

const ConsentForm__PermissionRequestListTitle: TextStyle = function (textProps)
{
    return {
        ...TextVariant.Default(textProps),
        fontSize: 16,
        fontWeight: "bold",
        color: Color.Gainsboro
    };
};

const ConsentForm__PermissionRequestItem: ViewStyle = function (viewProps)
{
    return {
        ...ViewVariant.Default(viewProps),
        alignSelf: "stretch",
        flexDirection: "row",
        marginTop: 20
    };
};

const ConsentForm__PermissionRequestIcon: IconStyle = function (iconProps)
{
    return {
        ...IconVariant.Default(iconProps),
        alignSelf: "flex-start",
        width: 24,
        height: 24,
        fontSize: 24,
        color: Color.Blue,
        marginTop: 3
    };
};

const ConsentForm__PermissionRequestTitleContainer: ViewStyle = function (viewProps)
{
    return {
        ...ViewVariant.Default(viewProps),
        flex: 1,
        alignItems: "flex-start",
        rowGap: 2,
        paddingLeft: 10
    };
};

const ConsentForm__PermissionRequestTitle: TextStyle = function (textProps)
{
    return {
        ...TextVariant.Default(textProps),
        lineHeight: 21,
        fontWeight: "bold",
        color: Color.Blue
    };
};

const ConsentForm__PermissionRequestDescription: TextStyle = function (textProps)
{
    return {
        ...TextVariant.Default(textProps),
        lineHeight: 21,
        color: Color.Neutral
    };
};

const ConsentForm__AcceptButton__Root: PressableStyle = function (pressableProps, pressableState)
{
    const buttonContext = ButtonContextHook.useButtonContext();

    const inheritedStyle = ButtonVariant.SolidRectangular(buttonContext.props).Root(pressableProps, pressableState);

    return {
        ...inheritedStyle,
        flexDirection: "row-reverse",
        width: "100%",
        height: 40,
        marginTop: 25
    };
};

const ConsentForm__AcceptButton__Label: TextStyle = function (textProps)
{
    const buttonContext = ButtonContextHook.useButtonContext();

    const inheritedStyle = ButtonVariant.SolidRectangular(buttonContext.props).Label(textProps);

    return {
        ...inheritedStyle,
        fontSize: 16,
        fontWeight: "bold"
    };
};

const ConsentForm__AcceptButton: ButtonStyle = function (buttonProps)
{
    return {
        ...ButtonVariant.SolidRectangular(buttonProps),
        Root: ConsentForm__AcceptButton__Root,
        Label: ConsentForm__AcceptButton__Label
    };
};

const ConsentForm__DenyButton__Root: PressableStyle = function (pressableProps, pressableState)
{
    const buttonContext = ButtonContextHook.useButtonContext();

    const inheritedStyle = ButtonVariant.OutlinedRectangular(buttonContext.props).Root(pressableProps, pressableState);

    return {
        ...inheritedStyle,
        height: "auto",
        paddingVertical: 0,
        borderColor: Color.Transparent,
        backgroundColor: Color.Transparent,
        marginTop: 20
    };
};

const ConsentForm__DenyButton__Icon: IconStyle = function (iconProps)
{
    const buttonContext = ButtonContextHook.useButtonContext();
    const pressableContext = PressableContextHook.usePressableContext();

    const inheritedStyle = ButtonVariant.OutlinedRectangular(buttonContext.props).Icon(iconProps);

    return {
        ...inheritedStyle,
        fontSize: 12,
        color: pressableContext.state.isPressed
            ? Color.Blue
            : pressableContext.state.isHovered
                ? Color.White
                : Color.Neutral
    };
};

const ConsentForm__DenyButton__Label: TextStyle = function (textProps)
{
    const buttonContext = ButtonContextHook.useButtonContext();
    const pressableContext = PressableContextHook.usePressableContext();

    const inheritedStyle = ButtonVariant.OutlinedRectangular(buttonContext.props).Label(textProps);

    return {
        ...inheritedStyle,
        fontSize: 12,
        fontWeight: "bold",
        color: pressableContext.state.isPressed
            ? Color.Blue
            : pressableContext.state.isHovered
                ? Color.White
                : Color.Neutral
    };
};

const ConsentForm__DenyButton: ButtonStyle = function (buttonProps)
{
    return {
        ...ButtonVariant.OutlinedRectangular(buttonProps),
        Root: ConsentForm__DenyButton__Root,
        Icon: ConsentForm__DenyButton__Icon,
        Label: ConsentForm__DenyButton__Label
    };
};

export const Default: ConsentFormStyle = function ()
{
    return {
        Root: ConsentForm__Root,
        FormLogo: ConsentForm__FormLogo,
        FormTitle: ConsentForm__FormTitle,
        FormSubtitle: ConsentForm__FormSubtitle,
        PermissionRequestList: ConsentForm__PermissionRequestList,
        PermissionRequestListTitle: ConsentForm__PermissionRequestListTitle,
        PermissionRequestItem: ConsentForm__PermissionRequestItem,
        PermissionRequestIcon: ConsentForm__PermissionRequestIcon,
        PermissionRequestTitleContainer: ConsentForm__PermissionRequestTitleContainer,
        PermissionRequestTitle: ConsentForm__PermissionRequestTitle,
        PermissionRequestDescription: ConsentForm__PermissionRequestDescription,
        AcceptButton: ConsentForm__AcceptButton,
        DenyButton: ConsentForm__DenyButton
    };
};
