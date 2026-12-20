import {type AllPropertiesMustPresent, Ts, useComponentContext, useComputedStyle} from "@miniskylab/antimatter-framework";
import {NavButton} from "@miniskylab/antimatter-nav-button";
import {View} from "@miniskylab/antimatter-view";
import React, {JSX} from "react";
import {NavbarContext, NavbarProps} from "./models";
import * as Variant from "./variants";

/**
 * A long, narrow, horizontal area on screen that contains navigation buttons that users can press to navigate to different locations within
 * a system.
 */
export function Navbar({
    style = Variant.Default,
    currentRoute,
    tabs = []
}: NavbarProps): JSX.Element
{
    const props: AllPropertiesMustPresent<NavbarProps> = {
        style, currentRoute, tabs
    };

    const context = useComponentContext<NavbarContext>({props});

    Ts.Error.throwIfNullOrUndefined(style);
    const {computedStyle} = useComputedStyle(style, props);

    return (
        <NavbarContext.Provider value={context}>
            <View style={computedStyle.Root}>
                {tabs.map((x, i) => <NavButton key={i} style={computedStyle.Tab} {...x} />)}
            </View>
        </NavbarContext.Provider>
    );
}
