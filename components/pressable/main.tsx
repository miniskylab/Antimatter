import {type AllPropertiesMustPresent, Ts, useComponentContext, useComputedStyle} from "@miniskylab/antimatter-framework";
import React, {forwardRef, JSX, RefObject, useImperativeHandle, useRef, useState} from "react";
import ReactNative from "react-native";
import {AnimatedPressable} from "./components";
import {PressableContext, PressableProps, type PressableState} from "./models";
import * as Variant from "./variants";

export const Pressable = forwardRef(function Pressable(
    {
        style = Variant.Default,
        children,
        tabIndex = 0,
        isDisabled = false,
        onPress
    }: PressableProps,
    ref: RefObject<PressableInstance>
): JSX.Element | null
{
    const props: AllPropertiesMustPresent<PressableProps> = {
        style, children, tabIndex, isDisabled, onPress
    };

    const [isHovered, setIsHovered] = useState(false);
    const [isPressed, setIsPressed] = useState(false);
    const state: PressableState = {isHovered, isPressed};

    const internalRef = useRef<PressableInstance>(null);

    const context = useComponentContext<PressableContext>({props, state});

    Ts.Error.throwIfNullOrUndefined(style);
    const {computedStyle, imperativeHandles} = useComputedStyle(style, props, state);

    useImperativeHandle(ref, () => ({...internalRef.current!, ...imperativeHandles}), []);

    if (isDisabled && (isHovered || isPressed))
    {
        setIsHovered(false);
        setIsPressed(false);
        return null;
    }

    return (
        <PressableContext.Provider value={context}>
            <AnimatedPressable
                ref={internalRef}
                style={computedStyle}
                tabIndex={tabIndex}
                onHoverIn={() => { setIsHovered(!isDisabled); }}
                onHoverOut={() => { setIsHovered(false); }}
                onPressIn={() => { setIsPressed(!isDisabled); }}
                onPressOut={() => { setIsPressed(false); }}
                onPress={!isDisabled && onPress ? onPress : undefined}
            >
                {children}
            </AnimatedPressable>
        </PressableContext.Provider>
    );
});

export type PressableInstance<TExtra extends object = object> = Omit<ReactNative.PressableInstance, keyof TExtra> & TExtra;
