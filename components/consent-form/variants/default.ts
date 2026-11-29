import {ButtonContextHook, type ButtonStyle, ButtonVariant} from "@miniskylab/antimatter-button";
import {Color} from "@miniskylab/antimatter-color-scheme";
import {type IconStyle, IconVariant} from "@miniskylab/antimatter-icon";
import {type PressableStyle} from "@miniskylab/antimatter-pressable";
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
        padding: 30,
        borderRadius: 10,
        backgroundColor: Color.Background,
        shadowOffset: {width: 0, height: 10},
        shadowRadius: 20,
        shadowColor: Color.Black,
        shadowOpacity: 1
    };
};

const ConsentForm__Logo: IconStyle = function (iconProps)
{
    return {
        ...IconVariant.Default(iconProps),
        width: 80,
        height: 80,
        fontSize: 80,
        color: Color.Neutral
    };
};

const ConsentForm__Title: TextStyle = function (textProps)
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

const ConsentForm__Subtitle: TextStyle = function (textProps)
{
    return {
        ...TextVariant.Default(textProps),
        lineHeight: 20,
        marginTop: 10,
        marginBottom: 5,
        fontSize: 16,
        color: Color.Gray,
        textAlign: "justify"
    };
};

const ConsentForm__AcceptButton__Root: PressableStyle = function (pressableProps, pressableState)
{
    const buttonContext = ButtonContextHook.useButtonContext();

    const inheritedStyle = ButtonVariant.SolidRectangular(buttonContext.props).Root(pressableProps, pressableState);

    return {
        ...inheritedStyle,
        width: "100%",
        height: 40,
        marginTop: 30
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

    const inheritedStyle = ButtonVariant.SolidRectangular(buttonContext.props).Root(pressableProps, pressableState);

    return {
        ...inheritedStyle,
        width: "100%",
        height: 40,
        marginTop: 30,
        ...pressableState.pressed
            ? {
                borderColor: Color.Gray__b10,
                backgroundColor: Color.Gray__b10
            }
            : pressableState.hovered
                ? {
                    borderColor: Color.Gray__w25,
                    backgroundColor: Color.Gray__w25
                }
                : {
                    borderColor: Color.Gray,
                    backgroundColor: Color.Gray
                }
    };
};

const ConsentForm__DenyButton__Label: TextStyle = function (textProps)
{
    const buttonContext = ButtonContextHook.useButtonContext();

    const inheritedStyle = ButtonVariant.SolidRectangular(buttonContext.props).Label(textProps);

    return {
        ...inheritedStyle,
        fontSize: 16,
        fontWeight: "bold"
    };
};

const ConsentForm__DenyButton: ButtonStyle = function (buttonProps)
{
    return {
        ...ButtonVariant.SolidRectangular(buttonProps),
        Root: ConsentForm__DenyButton__Root,
        Label: ConsentForm__DenyButton__Label
    };
};

export const Default: ConsentFormStyle = function ()
{
    return {
        Root: ConsentForm__Root,
        Logo: ConsentForm__Logo,
        Title: ConsentForm__Title,
        Subtitle: ConsentForm__Subtitle,
        AcceptButton: ConsentForm__AcceptButton,
        DenyButton: ConsentForm__DenyButton
    };
};
