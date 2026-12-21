import {
    type AllPropertiesMustPresent,
    EMPTY_STRING,
    isNotNullAndUndefined,
    Ts,
    useComponentContext,
    useComputedStyle
} from "@miniskylab/antimatter-framework";
import {RangeSlider} from "@miniskylab/antimatter-range-slider";
import {Text} from "@miniskylab/antimatter-text";
import {View} from "@miniskylab/antimatter-view";
import React, {JSX} from "react";
import {Props, SummaryContext} from "./models";

export function Component({
    style,
    section1Label = EMPTY_STRING,
    section1MainValue = EMPTY_STRING,
    section1SubValue = EMPTY_STRING,
    sectionBridgeMainLabel = EMPTY_STRING,
    sectionBridgeSubLabel = EMPTY_STRING,
    section2Label = EMPTY_STRING,
    section2MainValue = EMPTY_STRING,
    section2SubValue = EMPTY_STRING,
    progressBarValue
}: Props): JSX.Element
{
    const props: AllPropertiesMustPresent<Props> = {
        style, section1Label, section1MainValue, section1SubValue, sectionBridgeMainLabel, sectionBridgeSubLabel, section2Label,
        section2MainValue, section2SubValue, progressBarValue
    };

    const sectionBridgeAuxLabel = isNotNullAndUndefined(progressBarValue) && progressBarValue !== 0
        ? `${Ts.Number.toPercent(progressBarValue).toFixed(0)}% • ${Ts.Number.toPercent(1 - progressBarValue).toFixed(0)}%`
        : EMPTY_STRING;

    const context = useComponentContext<SummaryContext>({props});

    Ts.Error.throwIfNullOrUndefined(style);
    const {computedStyle} = useComputedStyle(style, props);

    return (
        <SummaryContext.Provider value={context}>
            <View style={computedStyle.Root}>
                <View style={computedStyle.Section1}>
                    <View style={computedStyle.Section1Content}>
                        <Text style={computedStyle.Section1Label}>{section1Label}</Text>
                        <Text style={computedStyle.Section1MainValue}>{section1MainValue}</Text>
                        {section1SubValue && <Text style={computedStyle.Section1SubValue}>{section1SubValue}</Text>}
                    </View>
                    <View style={computedStyle.Connector}/>
                </View>
                {(sectionBridgeMainLabel || sectionBridgeSubLabel || sectionBridgeAuxLabel) && (
                    <View style={computedStyle.SectionBridge}>
                        <Text style={computedStyle.SectionBridgeAuxLabel}>{sectionBridgeAuxLabel}</Text>
                        <Text style={computedStyle.SectionBridgeMainLabel}>{sectionBridgeMainLabel}</Text>
                        <Text style={computedStyle.SectionBridgeSubLabel}>{sectionBridgeSubLabel}</Text>
                    </View>
                )}
                <View style={computedStyle.Section2}>
                    <View style={computedStyle.Connector}/>
                    <View style={computedStyle.Section2Content}>
                        <Text style={computedStyle.Section2Label}>{section2Label}</Text>
                        <Text style={computedStyle.Section2MainValue}>{section2MainValue}</Text>
                        {section2SubValue && <Text style={computedStyle.Section2SubValue}>{section2SubValue}</Text>}
                    </View>
                </View>
                {isNotNullAndUndefined(progressBarValue) && (
                    <RangeSlider
                        style={computedStyle.ProgressBar}
                        minValue={0}
                        maxValue={1}
                        value={Ts.Number.clamp(progressBarValue, 0, 1)}
                        isDisabled={true}
                    />
                )}
            </View>
        </SummaryContext.Provider>
    );
}
