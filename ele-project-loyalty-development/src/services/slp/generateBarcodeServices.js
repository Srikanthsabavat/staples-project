import JsBarcode from 'jsbarcode';
import { DOMImplementation, XMLSerializer } from 'xmldom';

export default class GenerateBarcodeServices {

    constructor(req) {
        this.req = req;
    }

    async generateBarcode() {
        const barcodeNumber = this.req.rewardsNumber ? `${this.req.rewardsNumber}`.padStart(10, '0') : null;
        const xmlDocument = new DOMImplementation().createDocument('http://www.w3.org/1999/xhtml', 'html', null);
        const svgNode = xmlDocument.createElementNS('http://www.w3.org/2000/svg', 'svg');

        if (barcodeNumber) {
            JsBarcode(
                svgNode,
                barcodeNumber,
                { displayValue: false, xmlDocument }
            );
            const barcodeSVGText = new XMLSerializer().serializeToString(svgNode);
            return {
                barcodeSVGText,
                barcodeNumber
            };
        }

        return {};
    }
}

