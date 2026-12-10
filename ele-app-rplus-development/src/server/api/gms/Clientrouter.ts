import ItemServiceIntegration from "../sparx/ItemService/Itemservice";
import {IrisLog,AppConfig} from 'iris-node-common';
import ContentService from '../contentService/contentService';
import serviceTiers from '../serviceTiers';
import SiteVariableSupport from '@ecuf/common/lib/utils/SiteVariableSupport';
import { pathFinder, AppRoute } from '../../pathfinder-nextjs'
import { fetchUserVariables } from '../../utils/userVariables';
import { Request, Response } from 'express';
import CustomPickService from "../customPick/customPickService";

const express = require('express');

let clientRouter = express.Router();


clientRouter.post('/findContent', (req, res) => {
  let contentService = new ContentService(serviceTiers.contentService, req, null).context(req);
  contentService.getContent(req, res, null)
});


clientRouter.get('/membershipSku', (req, response) => {
  let itemInfoObj = new ItemServiceIntegration("Itemservice", req).context(req);
  let skusdata: [any] = [AppConfig.get("membership").sku];
  let custAtt: [any] = AppConfig.get("membership").customerAttributes;
  if (typeof (custAtt) == 'undefined') {
    custAtt = [{}];
  }
  itemInfoObj.fetchSKUsInformation(skusdata,req, custAtt, null).then
  (data => {

    response.json(data);
  }).catch(error => {

    response.status(error.statusCode);
    IrisLog.error("error while getting the SKU data", null, {
      headers: IrisLog.pickHeaders(req)
    })
  });

});

interface RequestWithAddedProperties extends Request {
  tenantId: string
}

// potential redirects for caught errors
enum Redirects {
  Sba = '/gms/sba/sbaBenefits',
  DotCom = '/gms/plusBenefits'
}

/**
 * All the DOTCOM gms routes handler to return the userVariables content
 */
const clientRouteHandlerForDotcomAndSBA = async (req: RequestWithAddedProperties, res: Response) => {
  let routesObject: AppRoute

  try{
    routesObject = pathFinder(req);

    const override = (
      routesObject && routesObject.domain === "SBA" ||
      process.env.APP_DOMAIN === "SBA"
    ) ? {
      tenant: {
        legacy: 10101,
        fullName: 'StaplesAdvantage',
        shortName: 'sba'
      },
      isSBA: true
    } : {};

    const siteVariables = SiteVariableSupport.buildSiteVariables(req, process.env.NODE_CONFIG_ENV, override);
    const clientSBAConfigs = AppConfig.get("sba").clientConfigs || {};

    const userVariables = await fetchUserVariables({
      siteVariables,
      request: req,
      config: AppConfig.get('applicationConfig') || {}
    });

    res.send({
      [routesObject.pageName]: {
        userVariables,
        clientSBAConfigs: clientSBAConfigs
      }
    });
  } catch(exception) {
    const pagePath = req.path || '';
    const redirectPath = (req.tenantId === 'StaplesDotCom' ?  Redirects.DotCom : Redirects.Sba);

    if (AppConfig.get("errorPage").redirect && pagePath.indexOf(redirectPath) == -1) {
      return res.status(302).send({
        Name: 'RedirectHandler',
        status: 302,
        path: redirectPath
      });        
    }

    res.status(500).send({
        [routesObject.pageName]: {}
    });
  }
};

const customPickPageHandler = async (req: RequestWithAddedProperties, res: Response) => {
  const customPickService = new CustomPickService(req).context(req);

  customPickService.getInitData(req, res)
  .then((modelData) => res.send(modelData))
  .catch((error) => {
    IrisLog.error('CUSTOMPICK-PAGE-DATA-FETCH_FAILURE', error, {
      headers: IrisLog.pickHeaders(req),
    });

    return {
      errorPage: {
        code: error.statusCode || 500,
        message: 'Unable to load custom pick page'
      }
    }
  });
  // .catch(error => {
  //   IrisLog.error("[retrieveCustomPickSkus]-Error in retrieveCustomPickSkus", error, {
  //     error: Util.clearError(error),
  //     headers: IrisLog.pickHeaders(req)
  //   });
  //   response.status(error.statusCode || 500);
  //   response.json(error.statusMessage || "Issue with while retriving Custom picks")
  // })

};

clientRouter.get('/gms/custompick', customPickPageHandler);

/**
 * DOTCOM routes identifier router module
 */
clientRouter.get(/\/gms\/(enroll|plusBenefits|membershipHub)/, clientRouteHandlerForDotcomAndSBA);

/**
 * 1.) SBA single path routes identifier router module
 */
clientRouter.get(/\/gms\/sba\/(sbaBenefits|officeHero|proPriceProtection|breakroomPremium|qmembership|memberServices|qsr|gd)/, clientRouteHandlerForDotcomAndSBA);

/**
 * 2.) SBA terms & conditions multilevel paths routes identifier router module
 */
clientRouter.get(/\/gms\/sba\/termsandconditions\/(premium|select|priceMatchPremium)/, clientRouteHandlerForDotcomAndSBA);

 /**
  * 3.) SBA multilevel path routes identifier router module
  */
  clientRouter.get('/gms/sba/benefits/select', clientRouteHandlerForDotcomAndSBA);

module.exports = clientRouter;
