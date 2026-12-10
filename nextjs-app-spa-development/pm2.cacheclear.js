/**
 * The method to send message to clear in-memory cache on all the pm2 process without restarting the processes
 * @return {Promise<void>}
 */

/* eslint-disable no-console */
const pm2 = require('pm2');
const map = require('lodash/map');


pm2.connect(() => {
  pm2.list((err, data) => {
    map(data, (pm2Process) => {
      const processId = pm2Process.pm_id;
      pm2.sendDataToProcessId(processId, {
        id: processId,
        type: 'process:msg',
        data : {
          message: 'cacheClear'
        },
        topic: true
      }, (err) => {
        if (err) {
          console.error('NEXT_HF_CACHE_CLEAR_ERR_001', `Exception while sending message to process - ${processId}`, err);
        }
      });
    });
    pm2.disconnect(() => {});
  });
});

