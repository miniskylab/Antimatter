import {type ComponentContext} from "@miniskylab/antimatter-framework";
import {createContext} from "react";
import {ConsentFormProps} from "./props";

export const ConsentFormContext = createContext<ConsentFormContext>(undefined);
export type ConsentFormContext = ComponentContext<ConsentFormProps>;
