import { baseRouter } from "../../base-router/base-router";
import PointHistoryServices from "../../../../services/rewards/PointHistoryServices";
import OrderNumberUrlServices from "../../../../services/rewards/OrderNumberUrlServices";

const router = baseRouter(true);
router.post("/getPointHistory", (request, response, next) => {
  const PointHistoryService = new PointHistoryServices('', request).context(request);

  PointHistoryService.getPointHistory()
    .then((result) => {
      response.status(result.statuscode === 200 ? 200 : 500).json(result);
    })
    .catch((error) => {
      console.error("Error fetching data:", error.message);
      next(error);
    })
    .finally(() => {
      request = null;
      response = null;
      next = null;
    });
});


router.post("/getOrderNumberUrl", (request, response, next) => {
  const OrderNumberUrl= new OrderNumberUrlServices('', request).context(request);

  OrderNumberUrl.getOrderNumberUrl()
    .then((result) => {
      response.status(result.statuscode === 200 ? 200 : 500).json(result);
    })
    .catch((error) => {
      console.error("Error fetching data:", error.message);
      next(error);
    })
    .finally(() => {
      request = null;
      response = null;
      next = null;
    });
});

module.exports = router;
