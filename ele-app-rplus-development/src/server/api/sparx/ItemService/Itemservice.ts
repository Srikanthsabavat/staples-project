import chunk from "lodash/chunk";
import isEmpty from "lodash/isEmpty";
import forEach from "lodash/forEach";
import find from "lodash/find";
import { NephosService, express, AppConfig, IrisLog } from "iris-node-common";
import { Promise } from 'es6-promise';
import InternalService from "../../internalService";
import { IItemServiceResponse, IItemProductDetail } from '../interfaces/iItemServiceResponse';
import { IProductDetail } from '../interfaces/IProductDetail';
import { IProductDetailRequest } from '../interfaces/iItemServiceRequest';
import APIUtils from '../../apiUtils';
import { ItemUtility } from '@euf/client-service-item/lib/utility';
import ProductTileService from '@euf/client-service-product-tile/lib/service/product-tile/product-tile-service';
import ServiceContext from '@ecuf/common/lib/utils/ServiceContext';
import SiteVariableSupport from '@ecuf/common/lib/utils/SiteVariableSupport';
import { IrisItemService } from '@euf/client-service-item/lib/service';

export default class itemServiceIntegration extends NephosService {
  productDetails: any;
  apiUtils = new APIUtils();
  constructor(_name: string, req: express.Request, _session?: string) {
    super(_name, req);
    if (!!req) {
      this.context(req);
    }
  }

  getZipCode(tenantId: string) {
    const ZIPCODE_DOTCOM = '01702',
      ZIPCODE_SBA = '07508'
    return this.apiUtils.isDotCom(tenantId) ? ZIPCODE_DOTCOM : ZIPCODE_SBA;
  }

  getTierBService(request: any) {
    return new InternalService(this.apiUtils.getServiceName().TIER_B_ITEM, request).context(request);
  };

  generateAPIRequestHeader(request: any, suffixCodes: any[], sku: any) {
    const headerOptions = this.apiUtils.getHeaderOptions(request);
    let requestData: IProductDetailRequest = {};
    requestData.locale = request.locale;
    requestData.zipCode = this.getZipCode(request.tenantId);
    requestData.baseProduct = true;
    requestData.channelId = 'WEB';
    requestData.tenantId = request.tenantId;
    requestData.customerAttributes = suffixCodes;
    requestData.itemIds = sku;
    headerOptions.body = requestData;
    return {
      ...request.body,
      ...headerOptions.body,
      skus: sku,
      serviceContext: {...requestData}
    };
  }

  fetchProductTileInformation(skus: any[], request: any): any {
    IrisLog.info("SKU Info", "SKUS to be retrieved from Item service: " + skus);

    return Promise.resolve()
      .then(() => {
        const cookies = request.cookies;
        const zipCode = cookies.zipcode || "01702";
        const siteVariables = SiteVariableSupport.buildSiteVariables(request, process.env.NODE_CONFIG_ENV);
        const suffixCodes = [ AppConfig.get("suffixCodes").customPick ];
        const cisResponse = { ORCHID: { suffixCodes }, UBAS: { suffixCodes } };
        const user = {};

        const serviceContext = new ServiceContext(siteVariables.tenant.fullName, '', siteVariables.hyphenatedLocale, siteVariables.channelId, siteVariables.siteId, zipCode,'', '', '', user, cisResponse);
        const inputs = {sparq: true};
        return ProductTileService.buildProductTileInput(serviceContext, skus, inputs, request);
      })
      .catch((error) => {
        IrisLog.error('Failed to call ProductTileService.buildProductTileInput', error, error);
        return this.productDetails;
      });
  };

  fetchSKUsInformation(skus: any[], request: any, suffixCodes: any[], carouselType?: any): any {
    IrisLog.info("SKU Info", "SKUS to be retrieved from Item service: " + skus);
    this.productDetails = [];
    let tenantId = request.tenantId;
    let skuPromises = [],
      skuPartitions = chunk(skus, 25);
      const IrisItemServiceObj = new IrisItemService(request);
    
      forEach(skuPartitions, (sku) => {
      const headerOptions = this.generateAPIRequestHeader(request, suffixCodes, sku);
      skuPromises.push(IrisItemServiceObj.findItem(headerOptions));
    });

    return Promise.all(skuPromises)
      .then((skusResult) => {
        skusResult.forEach(result => {
          this.getProductDetail(result, tenantId, carouselType);
        });
        return this.productDetails;
      });
  };

  getPrice(paramItem: any, tenantId: any): Map<string, any> {
    let price = new Map();
    let priceMap = this.getPriceInfo(paramItem, "ONE_TIME_PURCHASE");

    if (priceMap.hasOwnProperty("regularPrice")) {
      const regularPrice = this.apiUtils.isDotCom(tenantId)
        ? priceMap['regularPrice']
        : `$ ${(paramItem.price.item[0].priceInfo[0].finalPrice || paramItem.product.offerPrice)}`;

      const finalPrice = this.apiUtils.isDotCom(tenantId)
        ? priceMap['finalPrice']
        : `$ ${(paramItem.price.item[0].priceInfo[0].finalPrice || paramItem.product.offerPrice)}`;


      price.set('ORIGINAL_PRICE', regularPrice);
      price.set('PRICE', finalPrice);
      price.set('DISCONTINUED', false);
    } else {
      price.set('DISCONTINUED', true);
    }

    price.set('unitOfMeasureComposite',priceMap["unitOfMeasureComposite"]);
    price.set('quantity',priceMap["quantity"]);
    return price;
  }

  getProductImages(paramItem: any, tenantId: any): string {
    if (paramItem.product.images && paramItem.product.images["standard"]) {
      const SBA_IMAGE_URL = 'https://images.staplesadvantage.com/is/image/Staples/';

      return this.apiUtils.isDotCom(tenantId)
        ? paramItem.product.images["standard"][0]
        : `${SBA_IMAGE_URL}${paramItem.product.images["standard"][0]}`;
    }
  }

  getPriceValue (item) {

    let price = ItemUtility.getFinalPriceAfterRebate(item);
    
    price = price < 0 ? '' : price;
    
    return price;
    
  }

  getProductDetail(response: IItemServiceResponse, tenantId: any, carouselType?: any): {}[] {

    response.items.forEach((paramItem) => {

      let productDetail: IItemProductDetail = {};
      let productPrice: Map<string, any> = this.getPrice(paramItem, tenantId);

      if (productPrice.get('DISCONTINUED')) {
        productDetail.discontinued = productPrice.get('DISCONTINUED');
      } else {
        let pricePrefixText = carouselType && carouselType === "Custom Pick" ? null : "Member Price",
          promoMessage = carouselType ? carouselType : null,
          numberRegex = /\d+/;

        productDetail.itemId = paramItem.itemID;
        productDetail.originalPrice = productPrice.get('ORIGINAL_PRICE');
        productDetail.price = productPrice.get('PRICE');
        productDetail.url = paramItem.product.url;
        productDetail.priceValue = this.getPriceValue(paramItem);

        productDetail.units = productPrice.get("unitOfMeasureComposite");
        productDetail.unitsNum = !numberRegex.test(productDetail.units) ? productPrice.get("quantity") : "";

        productDetail.rating = paramItem.product.review["rating"];
        productDetail.ratingCount = paramItem.product.review["count"];
        productDetail.uom = productPrice.get("unitOfMeasureComposite");
        productDetail.uomQuantity = productPrice.get("quantity");

        productDetail.title = paramItem.product.name;
        productDetail.image = this.getProductImages(paramItem, tenantId);
        productDetail.model = paramItem.product.manufacturerPartNumber;
        productDetail.ratingUrl = '';
        productDetail.inStoreOnly = false;

        productDetail.bopisEligible = paramItem.product.flags.bopisEligible;
        productDetail.autoRestockEligible = paramItem.product.flags.autoRestockEligible;
        productDetail.replenishmentEligible = paramItem.product.flags.smartRestockEligible;
        productDetail.oversizedEligible = paramItem.product.flags.oversizeShipping;

        productDetail.heavyWeightSku = paramItem.product.flags.heavyWeightSku;
        productDetail.addonEligible = paramItem.product.flags.addOnSku;
        productDetail.addEcoFeeToFinalPrice = paramItem.product.flags.envRecoveryFee;
        productDetail.mathStoryText = '';
        productDetail.learnMoreLink = '';

        productDetail.pricePrefixText = pricePrefixText;
        productDetail.ctaText = 'Add to cart';
        productDetail.additionalMsg = {};
        productDetail.promoMessage = promoMessage;
        if (paramItem.product && paramItem.product.description['bullets']) {
          productDetail.bullets = paramItem.product.description['bullets'];
        }

        this.productDetails.push(productDetail);
      }
    })
    return this.productDetails;
  }

  getUomDetails(item: any): {} {
    let inventory = item.inventory;
    let uomMap: {} = {}
    if (inventory != undefined) {
      let inventoryItems = inventory.items;
      let inventoryItem = find(inventoryItems, (invItem) => {
        return invItem['itemId'] === item.itemID
      })
      uomMap["uomFactor"] = inventoryItem["uomFactor"];
      uomMap["uom"] = inventoryItem["uom"];
    }
    return uomMap;
  }

  getPriceInfo(item: any, purchaseOptionType: string): {} {
    let price = item.price;
    let priceMap: {} = {}
    //L.info(item.price)
    if (price != undefined) {
      let priceItems = price.item
      let priceItem = find(priceItems, (pItem) => {
        return pItem['itemId'] === item.itemID
      })
      priceItem['priceInfo'].find(priceInfo => {
        let x = priceInfo['purchaseOptionType'] === purchaseOptionType ? priceInfo : null;

        if (x) {
          priceMap["regularPrice"] = x["basePrice"];
          priceMap["finalPrice"] = x["finalPrice"];
          if(priceItem.hasOwnProperty("unitOfMeasureComposite")) {
            priceMap["unitOfMeasureComposite"] = priceItem["unitOfMeasureComposite"].unitOfMeasure;
            priceMap["quantity"] = priceItem["quantity"];
          }
        }
      })

    }
    return priceMap;
  }


  /** ItemService api to get Item details and returns the ItemServiceResponse**/
  fetchItemDetails(skus: any[], request: any, carouselType?: any): any {

    let suffixCodes = [];
    suffixCodes.push({ 'name': "suffixCodes", 'value': AppConfig.get("suffixCodes").customPick })
    IrisLog.info("SKU Info", "SKUS to be retrieved from Item service: " + skus);
    this.productDetails = [];
    let skuPromises = [],
      skuPartitions = chunk(skus, 25);
    const IrisItemServiceObj = new IrisItemService(request);

    forEach(skuPartitions, (sku) => {
      const headerOptions = this.generateAPIRequestHeader(request, suffixCodes, sku);
      skuPromises.push(IrisItemServiceObj.findItem(headerOptions));
    });

    return Promise.all(skuPromises)
      .then((skusResult) => {
        IrisLog.info("fetchItemDetails", "fetchItemDetails from itemService call =====> " + JSON.stringify(skusResult));
        return skusResult;
      })
      .catch((error) => {
        IrisLog.error(`Failed to call fetchSKUsInformation:`, error, error);
        return this.productDetails;
      });
  };

  populateProductDetails(response: IItemServiceResponse): {}[] {
    var productDetailsList = [];
    try {

      response.items.forEach((paramItem) => {
        IrisLog.info("populateProductDetails", 'productDetailsList :->--->' + JSON.stringify(paramItem));
        let productDetail: IProductDetail = {};

        let price = paramItem.price;
        if(!isEmpty(price)) {
          let priceItems = price.item

          let priceItem = find(priceItems, (pItem) => {
            return pItem['itemId'] === paramItem.itemID
          });

          let priceInfo = priceItem['priceInfo'].find(priceInfo => {
            return priceInfo['purchaseOptionType'] === "ONE_TIME_PURCHASE" ? priceInfo : null;
          })
          let uomMap = this.getUomDetails(paramItem);

          productDetail.partNumber = paramItem.product.partNumber;
          productDetail.productTitle = paramItem.product.name;
          productDetail.productLink = this.contructProductUrl(productDetail.productTitle, productDetail.partNumber);

          if (!isEmpty(priceInfo)) {
            productDetail.basePrice = priceInfo['basePrice'];
            productDetail.rMemberPrice = priceInfo['finalPrice'];
            productDetail.isDiscontinuedSku = false;
            productDetail.isBRPSku = this.isBrpSku(priceInfo);
          } else {
            productDetail.isDiscontinuedSku = true;
          }

          productDetail.uom = priceItem['unitOfMeasureComposite'].unitOfMeasure;
          productDetail.uomQuantity = priceItem.quantity;
          productDetail.uomFactor = uomMap["uomFactor"];
          productDetail.mfrNumber = paramItem.product.manufacturerPartNumber;
          productDetail.baseCategory = paramItem.product.baseCategory['id'];

          if (paramItem.product && paramItem.product.review["rating"]) {
            productDetail.rating = paramItem.product.review["rating"] * 10;
          }

          if (paramItem.product.images && paramItem.product.images["standard"]) {
            productDetail.productImage = paramItem.product.images["standard"][0];
          }

          if (paramItem.product && paramItem.product.description['bullets']) {
            productDetail.bullets = paramItem.product.description['bullets'];
          }
          productDetailsList.push(productDetail);
          //IrisLog.info("populateProductDetails", 'productDetail :->--->' + JSON.stringify(productDetail));
        }
        else{
          productDetail.partNumber=paramItem.itemID;
          productDetail.isDiscontinuedSku=true;
          productDetail.productImage="http://www.staples-3p.com/s7/is/image/Staples/sc7.image_not_available_sc7?$std$";
          productDetailsList.push(productDetail);
        }
      });
    }catch(e){
      IrisLog.info("error processing","error in product "+e);
    }
    //IrisLog.info("populateProductDetails", 'complete productDetailsList :->--->' + JSON.stringify(productDetailsList));
    return productDetailsList;
  }

  private isBrpSku(priceInfo: any): boolean {
    if (!isEmpty(priceInfo)) {
      let priceAdjustments = priceInfo['priceAdjustment'];
      if (!isEmpty(priceAdjustments)) {
        let brpSku = find(priceAdjustments, (adjustment) => {
          return adjustment["adjustmentType"] === "CBP_SAVINGS";
        });
        if(brpSku) {
          return true;
        }
      }
    }
    return false;
  }

  contructProductUrl(productTitle: string, sku: string) {
    let productUrl: string;
    if (!isEmpty(productTitle) && !isEmpty(sku)) {
      let title = productTitle.trim().replace(/[^a-zA-Z0-9]+/g, "-");
      productUrl = `/${title}/product_${sku}`;
    }
    return productUrl;
  }
}
