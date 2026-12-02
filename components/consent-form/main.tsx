import {Button} from "@miniskylab/antimatter-button";
import {type AllPropertiesMustPresent, Ts, useComponentContext, useComputedStyle} from "@miniskylab/antimatter-framework";
import {Icon} from "@miniskylab/antimatter-icon";
import {Text} from "@miniskylab/antimatter-text";
import {DefaultIconSet} from "@miniskylab/antimatter-typography";
import {View} from "@miniskylab/antimatter-view";
import React, {JSX} from "react";
import {ConsentFormContext, ConsentFormProps} from "./models";
import * as Variant from "./variants";

/**
 * A component that informs users about how their data will be collected, processed, or shared, and records their explicit permission.
 */
export function ConsentForm({
    style = Variant.Default,
    formLogo,
    formTitle,
    formSubtitle,
    permissionRequestListTitle,
    permissionRequests = [],
    acceptButton,
    denyButton,
    onAccept,
    onDeny
}: ConsentFormProps): JSX.Element
{
    const props: AllPropertiesMustPresent<ConsentFormProps> = {
        style, formLogo, formTitle, formSubtitle, permissionRequestListTitle, permissionRequests, acceptButton, denyButton, onAccept, onDeny
    };

    const context = useComponentContext<ConsentFormContext>({props});

    Ts.Error.throwIfNullOrUndefined(style);
    const {computedStyle} = useComputedStyle(style, props);

    return (
        <ConsentFormContext.Provider value={context}>
            <View style={computedStyle.Root}>
                <Icon style={computedStyle.FormLogo} name={formLogo}/>
                <Text style={computedStyle.FormTitle}>{formTitle}</Text>
                <Text style={computedStyle.FormSubtitle}>{formSubtitle}</Text>
                <View style={computedStyle.PermissionRequestList}>
                    <Text style={computedStyle.PermissionRequestListTitle}>{permissionRequestListTitle}</Text>
                    {permissionRequests.map((x, i) => (
                        <View key={i} style={computedStyle.PermissionRequestItem}>
                            <Icon style={computedStyle.PermissionRequestIcon} name={x.icon ?? DefaultIconSet.Origin}/>
                            <View style={computedStyle.PermissionRequestTitleContainer}>
                                <Text style={computedStyle.PermissionRequestTitle}>{x.title}</Text>
                                <Text style={computedStyle.PermissionRequestDescription}>{x.description}</Text>
                            </View>
                        </View>
                    ))}
                </View>
                <Button
                    style={computedStyle.AcceptButton}
                    label={acceptButton.label}
                    icon={DefaultIconSet.ArrowRight}
                    onPress={() => { onAccept?.(); }}
                />
                <Button
                    style={computedStyle.DenyButton}
                    label={denyButton.label}
                    icon={DefaultIconSet.ArrowLeft}
                    onPress={() => { onDeny?.(); }}
                />
            </View>
        </ConsentFormContext.Provider>
    );
}
