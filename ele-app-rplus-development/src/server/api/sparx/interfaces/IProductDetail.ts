export interface IProductDetail{

    partNumber?: any | {};
    basePrice?: number | '';
    rMemberPrice?: number | '';
    productTitle ?: string | '';
    productLink ?: string | '';
    productImage?: string | '';
    rating?: number | '';
    uom?: string | '';
    uomFactor?: number | '';
    uomQuantity?: number | '';
    bullets?: any[];
    baseCategory?: string | '';
    mfrNumber?: string | '';
    isDiscontinuedSku?: boolean | false;
    lockedInSku?: boolean | false;
    isBRPSku?: boolean | false;

}