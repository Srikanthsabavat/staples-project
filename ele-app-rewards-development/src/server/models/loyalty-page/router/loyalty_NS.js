import { baseRouter } from "../../base-router/base-router";
import { IrisLog } from "iris-node-common";
import AddressService from "../../../services/loyalty/userAddressService";
import CreateAddressService from "../../../services/loyalty/createAddress";
import GeneratePDFRecycleInkTonerServices from '../../../../services/rewards/GeneratePDFRecycleInkTonerServices';
import ValidateUserLabelInfoServices from '../../../../services/rewards/ValidateUserLabelInfoServices';
import GetCloverWarningMessageServices from '../../../../services/soap-integration/GetCloverErrorWarningMessage';

const router = baseRouter();


router.get("/getaddress", (request, response) => {
    const UserAddressService = new AddressService('', request).context(request);
    UserAddressService
        .getAddress()
        .then((result) => {
          response.json(result);
        })
        .catch((error) => {
            IrisLog.info('[LOYALTY-GET-ADDRESS]-', `Failure: Router: getaddress  : ${error}`);
            return error;
        });
});

router.post("/createaddress", (request, response, next) => {
    const createAddressService = new CreateAddressService('gp-api-tierb-user', request).context(request);

    createAddressService
        .createAddress()
        .then((result) => {
            IrisLog.info('Success: Router: Create Address: ', result);
            response.json(result);
        })
        .catch((error) => {
            IrisLog.error("Error: Router: Create Address: ", error);
            next(error);
        })
        .finally(() => {
            request = null;
            response = null;
            next = null;
        });

});

router.post("/generateShippingLabelPDF", (request, response, next) => {
    const generatePDFRecycleInkTonerServices = new GeneratePDFRecycleInkTonerServices(request);
  
    generatePDFRecycleInkTonerServices
      .generatePDF(request)
      .then((result) => {
        IrisLog.info('Success: Router: Generate ShippingLabel PDF: ', result);
        response.json(result);
      })
      .catch((error) => {
        IrisLog.error("Error: Router: Generate ShippingLabel PDF: ", error);
        next(error);
      })
      .finally(() => {
        request = null;
        response = null;
        next = null;
      });
  });
  
  router.post("/generateShippingLabel", (request, response, next) => {
    const validateUserLabelInfoServices = new ValidateUserLabelInfoServices(request);
  
    validateUserLabelInfoServices
      .validateUserLabelInfo(request)
      .then((result) => {
        IrisLog.info('Success: Router: Generate shipping label info: ', result);
        response.json(result);
      })
      .catch((error) => {
        IrisLog.error("Error: Router: generate shipping label info: ", error);
        next(error);
      })
      .finally(() => {
        request = null;
        response = null;
        next = null;
      });
  });

  router.post("/generateShippingLabelV2", (request, response, next) => {
    const validateUserLabelInfoServices = new ValidateUserLabelInfoServices(request);
  
    const inputValidation = validateUserLabelInfoServices.validateInputParamsV2();
    if (inputValidation) {
      IrisLog.error("Error: Router: generate shipping label info invalid input: ", inputValidation);
      response.statusMessage = inputValidation;
      response.status(400).end();
      return;
    }

    validateUserLabelInfoServices
      .createLabelId(request)
      .then((result) => {
        IrisLog.info('Success: Router: Generate shipping label info: ', result);
        response.json(result);
      })
      .catch((error) => {
        IrisLog.error("Error: Router: generate shipping label info: ", error);
        next(error);
      });
  });
  
  
  router.get("/getCloverErrorWarningMessage", (request, response, next) => {
    const getCloverWarningMesg = new GetCloverWarningMessageServices(request);
  
    getCloverWarningMesg
      .getMessage(request)
      .then((result) => {
        IrisLog.info('Success: Router: Get Clover Message :', result);
        response.json(result);
      })
      .catch((error) => {
        IrisLog.error('Error: Router: Get Clover Message :', error);
        next(error);
      })
      .finally(() => {
        request = null;
        response = null;
        next = null;
      });
  });

  router.get("/getCloverErrorWarningMessageV2", (request, response, next) => {
    const getCloverWarningMesg = new GetCloverWarningMessageServices(request);
  
    getCloverWarningMesg
      .getMessageV2(request)
      .then((result) => {
        IrisLog.info('Success: Router: Get Clover Message :', result);
        response.json(result);
      })
      .catch((error) => {
        IrisLog.error('Error: Router: Get Clover Message :', error);
        next(error);
      })
      .finally(() => {
        request = null;
        response = null;
        next = null;
      });
  });
  

module.exports = router;