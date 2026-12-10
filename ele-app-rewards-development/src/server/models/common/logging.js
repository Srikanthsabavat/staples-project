import { IrisLog } from 'iris-node-common';

export const logError = (error, code, req) => {
    IrisLog.error(code, error, { error, req });
}
