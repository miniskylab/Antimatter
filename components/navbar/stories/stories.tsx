import {withValidation} from "@miniskylab/antimatter-framework";
import {Sb} from "@miniskylab/antimatter-storybook";
import type {Meta, StoryObj} from "@storybook/react";
import React from "react";
import {Navbar} from "../main";
import {NavbarProps} from "../models";
import {TestData} from "./test-data";
import * as Variant from "./variants";

const NavbarWithValidation = withValidation(Navbar, NavbarProps);
export default {
    component: Navbar,
    title: "Components/Navigation Bar",
    render: args => (
        <NavbarWithValidation
            {...args}
            key={Sb.useNewKeyIfAnyOfTheseChanges([args.style])}
            currentRoute={TestData.getCurrentRoute()}
            tabs={TestData.getTabs()}
        />
    )
} satisfies Meta<typeof Navbar>;
type Story = StoryObj<typeof Navbar>;

export const Playground: Story = {
    argTypes: {
        style: Sb.styleSelector(Variant),
        currentRoute: Sb.locked,
        tabs: Sb.locked
    },
    args: {
        style: Sb.getVariantName(Variant, Variant.Storybook)
    }
};
