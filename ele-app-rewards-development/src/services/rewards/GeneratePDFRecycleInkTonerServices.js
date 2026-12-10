import axios from 'axios';
import { IrisLog } from "iris-node-common";
import { Util } from '@euf/cc-base/dist/api/util';

export default class GeneratePDFRecycleInkTonerServices {

    constructor(req) {
        this.request = req;
        this.pdfId = this.request.body.pdfId;
    }

    generatePDF() {
        let success = false
        return axios
            .get(`https://www.arsreclabel.com/Default.aspx?id=${this.pdfId}`, {
                responseType: 'arraybuffer',
                headers: {
                    'Content-Type': 'application/json',
                    'Accept': 'application/pdf'
                }
            })
            .then(result => {
                success = true;
                return {
                    success,
                    pdfBody: result.data
                };
            })
            .catch(error => {
                success = false;
                IrisLog.info(`GENERATE-PDF-RECYCLE-INKTONER-SERVICES-FAILURE`, error, {
                    error: Util.clearError(error),
                    headers: IrisLog.pickHeaders(this.request)
                });
                return {
                    error,
                    success
                };
            });
    }
}

