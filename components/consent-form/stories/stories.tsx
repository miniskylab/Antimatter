import {withValidation} from "@miniskylab/antimatter-framework";
import {Sb} from "@miniskylab/antimatter-storybook";
import {DefaultIconSet} from "@miniskylab/antimatter-typography";
import type {Meta, StoryObj} from "@storybook/react";
import React from "react";
import {ConsentForm} from "../main";
import {ConsentFormProps} from "../models";
import * as Variant from "../variants";

const ConsentFormWithValidation = withValidation(ConsentForm, ConsentFormProps);
export default {
    component: ConsentForm,
    title: "Components/Consent Form"
} satisfies Meta<typeof ConsentForm>;
type Story = StoryObj<typeof ConsentForm>;

export const Playground: Story = {
    argTypes: {
        style: Sb.styleSelector(Variant),
        logo: Sb.enumDropdown(DefaultIconSet),
        title: Sb.text(),
        subtitle: Sb.text(),
        acceptButton: Sb.locked,
        denyButton: Sb.locked
    },
    args: {
        style: Sb.getVariantName(Variant, Variant.Default),
        logo: DefaultIconSet.MiniSkyLab,
        title: "Consent Required",
        subtitle: "Review the required disclosures below and confirm your agreement to proceed.",
        acceptButton: {label: "Authorize"},
        denyButton: {label: "Cancel"},
        onAccept: () => { alert("Permissions Granted!"); },
        onDeny: () => { alert("Permissions Denied!"); }
    },
    render: args => <ConsentFormWithValidation {...args} key={Sb.useNewKeyIfAnyOfTheseChanges([args.style])}/>
};
