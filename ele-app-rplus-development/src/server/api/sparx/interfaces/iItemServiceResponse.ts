import { Response } from "express";

export interface IItemProductDetail{
    itemId?: any | {};
    originalPrice?: string | '';
    price?: string | '';
    url?: string | '';
    units?: string;
    unitsNum?: string;
    rating?: number | '';
    ratingCount?: number | '';
    title?: string | '';
    image?: string | '';
    model?: string | '';
    ratingUrl?: string | '';
    inStoreOnly?: boolean | false;
    bopisEligible?: boolean | false;
    autoRestockEligible?: boolean | false;
    replenishmentEligible?: boolean | false;
    oversizedEligible?: boolean | false;
    heavyWeightSku?: boolean | false;
    addonEligible?: boolean | false;
    addEcoFeeToFinalPrice?: boolean | false;
    mathStoryText?: string | '';
    learnMoreLink?: string | '';
    pricePrefixText?: string | '';
    ctaText?: string | '';
    additionalMsg?: string | {};
    promoMessage?: string | null;
    tenantId?: string | '';
    discontinued?: boolean | false;
    bullets?: string | {}
    uom?:string|null
    uomQuantity?:number|null
    priceValue?:number|null
}

export interface IItemServiceResponse extends Response {
    items?: Array<any>;
}
