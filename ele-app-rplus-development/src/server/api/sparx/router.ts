
import SparxService from "./service"
import {RequestPromiseOptions} from "request-promise-native";
import {AppConfig} from "iris-node-common";

const express = require('express')
let router = express.Router();


router.post('/sparxRecommendation', (req, response, next) => {
  let svc = new SparxService(req).context(req);
  let options: RequestPromiseOptions = {
    body: req.body
  };
  svc.sparxGetRecommendations(req, response,AppConfig.get("sparx").method,options).then(data => {
    response.json(data);
  }).catch((error) => {
    next(error)
  })
})



module.exports = router;
