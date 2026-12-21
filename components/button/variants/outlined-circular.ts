import {Color} from "@miniskylab/antimatter-color-scheme";
import {CursorType} from "@miniskylab/antimatter-framework";
import {type IconStyle, IconVariant} from "@miniskylab/antimatter-icon";
import {PressableContextHook, type PressableStyle, PressableVariant} from "@miniskylab/antimatter-pressable";
import {type TextStyle} from "@miniskylab/antimatter-text";
import {type ButtonStyle} from "../models";

const Button__Root: PressableStyle = function (pressableProps, pressableState)
{
    return {
        ...PressableVariant.Default(pressableProps, pressableState),
        width: 34,
        height: 34,
        borderRadius: 34 / 2,
        borderWidth: 2,
        borderStyle: "solid",
        borderColor: Color.Blue,
        cursor: CursorType.Pointer,
        backgroundColor: pressableState.isPressed
            ? Color.Blue
            : pressableState.isHovered
                ? Color.Blue__a10
                : Color.Transparent,
        ...pressableProps.isDisabled && {
            opacity: .2,
            cursor: CursorType.NotAllowed,
            borderColor: Color.Neutral
        }
    };
};

const Button__Icon: IconStyle = function (iconProps)
{
    const pressableContext = PressableContextHook.usePressableContext();

    return {
        ...IconVariant.Default(iconProps),
        fontSize: 14,
        color: pressableContext.props.isDisabled
            ? Color.Neutral
            : pressableContext.state.isPressed
                ? Color.Ambient
                : pressableContext.state.isHovered
                    ? Color.White
                    : Color.Blue
    };
};

const Button__Label: TextStyle = function ()
{
    return {
        display: "none"
    };
};

export const OutlinedCircular: ButtonStyle = function ()
{
    return {
        Root: Button__Root,
        Icon: Button__Icon,
        Label: Button__Label
    };
};
