
import { IrisLog } from 'iris-node-common';

import express = require('express');
import {helmet} from "iris-node-common/build/app/lib/helmet";
import { isLoggedInRequest } from "iris-node-common/build/app/common/utilities/identity";

 export const baseRouter:any=() => {
   const router= express.Router();
   router.use(helmet.frameguard({ action: 'deny' }));
   router.all("/*",(req: any, res, next) => {
     res.set('X-Frame-Options', 'DENY');
     if (!isLoggedInRequest(req) || typeof (req.sub) == 'undefined' || req.sub == '') {
       IrisLog.info("UnAuthorized","User is not authorised to access************************************");
       let error = {message: 'User is not authorised to access'}
       res.status(401);
       res.json(error);

     }
     else {
       next();
       res.set('X-Frame-Options', 'DENY');
     }
   });

   return router;
 }
