import {Button} from "@miniskylab/antimatter-button";
import {type AllPropertiesMustPresent, Ts, useComponentContext, useComputedStyle} from "@miniskylab/antimatter-framework";
import {Icon} from "@miniskylab/antimatter-icon";
import {Text} from "@miniskylab/antimatter-text";
import {View} from "@miniskylab/antimatter-view";
import React, {JSX} from "react";
import {ConsentFormContext, ConsentFormProps} from "./models";
import * as Variant from "./variants";

/**
 * A component that informs users about how their data will be collected, processed, or shared, and records their explicit permission.
 */
export function ConsentForm({
    style = Variant.Default,
    logo,
    title,
    subtitle,
    acceptButton,
    denyButton,
    onAccept,
    onDeny
}: ConsentFormProps): JSX.Element
{
    const props: AllPropertiesMustPresent<ConsentFormProps> = {
        style, logo, title, subtitle, acceptButton, denyButton, onAccept, onDeny
    };

    const context = useComponentContext<ConsentFormContext>({props});

    Ts.Error.throwIfNullOrUndefined(style);
    const {computedStyle} = useComputedStyle(style, props);

    return (
        <ConsentFormContext.Provider value={context}>
            <View style={computedStyle.Root}>
                <Icon style={computedStyle.Logo} name={logo}/>
                <Text style={computedStyle.Title}>{title}</Text>
                <Text style={computedStyle.Subtitle}>{subtitle}</Text>
                <Button
                    style={computedStyle.AcceptButton}
                    label={acceptButton.label}
                    onPress={() => { onAccept?.(); }}
                />
                <Button
                    style={computedStyle.DenyButton}
                    label={denyButton.label}
                    onPress={() => { onDeny?.(); }}
                />
            </View>
        </ConsentFormContext.Provider>
    );
}
