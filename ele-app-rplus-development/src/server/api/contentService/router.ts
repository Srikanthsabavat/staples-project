import express = require('express');
let router = express.Router();

import serviceTiers from '../serviceTiers';
import ContentService from './contentService';

router.post('/findContent', (req, res, next) => {
    let contentService = new ContentService(serviceTiers.contentService, req, null).context(req);
    contentService.getContent(req, res, null)
})

module.exports = router;
