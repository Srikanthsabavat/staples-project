import { Request } from "express";
export interface IProductDetailRequest {
    zipCode?: any | '';
    baseProduct?: boolean | true;
    itemIds?: any | {};
    locationIds?: any | {};
    tenantId?: string | '';
    locale?: string | 'en-US';
    channelId?: string | '';
    customerAttributes?: any[];
}
export interface IItemServiceRequest extends Request {
    zipCode?: any | '';
    baseProduct?: boolean | true;
    itemIds?: any | {};
    locationIds?: any | {};
    tenantId?: string | '';
    locale?: string | 'en-US';
    channelId?: string | '';
    customerAttributes?: any[];
}