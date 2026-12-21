import {ButtonContextHook} from "@miniskylab/antimatter-button";
import {Color} from "@miniskylab/antimatter-color-scheme";
import {CursorType} from "@miniskylab/antimatter-framework";
import {type IconStyle} from "@miniskylab/antimatter-icon";
import {NavButtonContextHook, type NavButtonStyle, NavButtonVariant} from "@miniskylab/antimatter-nav-button";
import {NavbarContextHook} from "@miniskylab/antimatter-navbar";
import {PressableContextHook, type PressableStyle} from "@miniskylab/antimatter-pressable";
import {type TextStyle} from "@miniskylab/antimatter-text";
import {type ViewStyle, ViewVariant} from "@miniskylab/antimatter-view";
import {type NavbarStyle} from "../models";

const Navbar__Root: ViewStyle = function (viewProps)
{
    return {
        ...ViewVariant.Default(viewProps),
        flexDirection: "row",
        justifyContent: "space-between",
        width: "100%",
        height: 55,
        paddingHorizontal: 5,
        backgroundColor: Color.Ambient,
        shadowOffset: {width: 0, height: 0},
        shadowRadius: 20,
        shadowColor: Color.White__a10,
        shadowOpacity: 1
    };
};

const Navbar__Tab__Root: PressableStyle = function (pressableProps, pressableState)
{
    const buttonContext = ButtonContextHook.useButtonContext();
    const navbarContext = NavbarContextHook.useNavbarContext();
    const navButtonContext = NavButtonContextHook.useNavButtonContext();

    const isSelectedTab = navbarContext.props.currentRoute === navButtonContext.props.destination;

    const inheritedStyle = NavButtonVariant.Default(navButtonContext.props)(buttonContext.props).Root(pressableProps, pressableState);

    return {
        ...inheritedStyle,
        flexDirection: "column",
        alignSelf: "stretch",
        minWidth: 72,
        maxWidth: 72,
        height: "auto",
        paddingVertical: 0,
        paddingHorizontal: 0,
        opacity: 1,
        cursor: isSelectedTab
            ? CursorType.Default
            : navButtonContext.props.isDisabled
                ? CursorType.NotAllowed
                : CursorType.Pointer,
        ...pressableState.isPressed
            ? {
                borderColor: Color.Blue,
                backgroundColor: Color.Blue
            }
            : {
                borderColor: Color.Transparent,
                backgroundColor: Color.Transparent
            }
    };
};

const Navbar__Tab__Icon: IconStyle = function (iconProps)
{
    const buttonContext = ButtonContextHook.useButtonContext();
    const navbarContext = NavbarContextHook.useNavbarContext();
    const navButtonContext = NavButtonContextHook.useNavButtonContext();
    const pressableContext = PressableContextHook.usePressableContext();

    const isSelectedTab = navbarContext.props.currentRoute === navButtonContext.props.destination;

    const inheritedStyle = NavButtonVariant.Default(navButtonContext.props)(buttonContext.props).Icon(iconProps);

    return {
        ...inheritedStyle,
        animations: undefined,
        height: 32,
        paddingTop: 5,
        fontSize: 25,
        color: isSelectedTab
            ? Color.Blue
            : pressableContext.props.isDisabled
                ? Color.Background
                : pressableContext.state.isPressed
                    ? Color.Ambient
                    : pressableContext.state.isHovered
                        ? Color.Blue
                        : Color.White
    };
};

const Navbar__Tab__Label: TextStyle = function (textProps)
{
    const buttonContext = ButtonContextHook.useButtonContext();
    const navbarContext = NavbarContextHook.useNavbarContext();
    const navButtonContext = NavButtonContextHook.useNavButtonContext();
    const pressableContext = PressableContextHook.usePressableContext();

    const isSelectedTab = navbarContext.props.currentRoute === navButtonContext.props.destination;

    const inheritedStyle = NavButtonVariant.Default(navButtonContext.props)(buttonContext.props).Label(textProps);

    return {
        ...inheritedStyle,
        height: 23,
        paddingLeft: 0,
        paddingRight: 0,
        fontSize: 13,
        color: isSelectedTab
            ? Color.Blue
            : pressableContext.props.isDisabled
                ? Color.Background
                : pressableContext.state.isPressed
                    ? Color.Ambient
                    : pressableContext.state.isHovered
                        ? Color.Blue
                        : Color.White
    };
};

const Navbar__Tab: NavButtonStyle = function (navButtonProps)
{
    return function (buttonProps)
    {
        return {
            ...NavButtonVariant.Default(navButtonProps)(buttonProps),
            Root: Navbar__Tab__Root,
            Icon: Navbar__Tab__Icon,
            Label: Navbar__Tab__Label
        };
    };
};

export const Default: NavbarStyle = function ()
{
    return {
        Root: Navbar__Root,
        Tab: Navbar__Tab
    };
};
