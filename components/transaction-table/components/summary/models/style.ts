import {WithoutStyle} from "@miniskylab/antimatter-framework";
import {RangeSliderStyle} from "@miniskylab/antimatter-range-slider";
import {TextStyle} from "@miniskylab/antimatter-text";
import {ViewStyle} from "@miniskylab/antimatter-view";
import {Props} from "./props";

export type Style = (summaryProps: WithoutStyle<Props>) => {
    Root: ViewStyle;
    Connector: ViewStyle;
    Section1: ViewStyle;
    Section1Content: ViewStyle;
    Section1Label: TextStyle;
    Section1MainValue: TextStyle;
    Section1SubValue: TextStyle;
    SectionBridge: ViewStyle;
    SectionBridgeMainLabel: TextStyle;
    SectionBridgeSubLabel: TextStyle;
    SectionBridgeAuxLabel: TextStyle;
    Section2: ViewStyle;
    Section2Content: ViewStyle;
    Section2Label: TextStyle;
    Section2MainValue: TextStyle;
    Section2SubValue: TextStyle;
    ProgressBar: RangeSliderStyle;
};
