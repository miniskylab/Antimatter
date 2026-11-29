import {useContextOrThrow} from "@miniskylab/antimatter-framework";
import {ConsentFormContext} from "../models";

export function useConsentFormContext(): NonNullable<ConsentFormContext> { return useContextOrThrow(ConsentFormContext); }
