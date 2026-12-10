import QssService from "./qssService"
import { baseRouter } from "../baseApi/BaseRouter";
let router = baseRouter();

router.get('/getQSS', (req: any, response, next) => {

  let qssService = new QssService("gp-api-tierb-global-membership", req).context(req);
  qssService.getQSS(req, response);
})

module.exports = router;
