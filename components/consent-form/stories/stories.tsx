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
        formLogo: Sb.enumDropdown(DefaultIconSet),
        formTitle: Sb.text(),
        formSubtitle: Sb.text(),
        permissionRequestListTitle: Sb.text(),
        permissionRequests: Sb.locked,
        acceptButton: Sb.locked,
        denyButton: Sb.locked
    },
    args: {
        style: Sb.getVariantName(Variant, Variant.Default),
        formLogo: DefaultIconSet.MiniSkyLab,
        formTitle: "Consent Required",
        formSubtitle: "Review the permission requests below and confirm your agreement to continue.",
        permissionRequestListTitle: "MiniSkyLab is requesting permission to:",
        permissionRequests: [
            {
                icon: DefaultIconSet.Flag,
                title: "Morbi faucibus",
                description: "Ut rutrum felis fermentum, luctus erat at, bibendum."
            },
            {
                icon: DefaultIconSet.Sun,
                title: "Lorem ipsum dolor sit amet",
                description: "Pellentesque ante sem, lacinia sed laoreet interdum, ultricies risus tempor libero."
            },
            {
                icon: DefaultIconSet.WiFi,
                title: "In est lectus, volutpat vehicula ultricies ut, congue ut lacus fames ac turpis",
                description: "Nam et mauris non felis iaculis molestie. Quisque consectetur lacus viverra turpis tincidunt gravida."
            }
        ],
        acceptButton: {label: "Agree & Continue"},
        denyButton: {label: "Decline & Go Back"},
        onAccept: () => { alert("Permissions Granted!"); },
        onDeny: () => { alert("Permissions Denied!"); }
    },
    render: args => <ConsentFormWithValidation {...args} key={Sb.useNewKeyIfAnyOfTheseChanges([args.style])}/>
};
