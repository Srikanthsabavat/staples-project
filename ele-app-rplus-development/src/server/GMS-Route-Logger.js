


const logFn = (response, startTime) => {
    console.info(`[GMSRouteLogger] Response: ${response.statusCode} ${response.req.originalUrl} ${new Date() - startTime} ms`)
}
const abortFn = (response, startTime) => {
   console.warn(`[GMSRouteLogger] Response: ${response.statusCode} ${response.req.originalUrl} ${new Date() - startTime} ms`)
}
const errorFn = (response, error, startTime) => {
   console.error(`[GMSRouteLogger] Response: ${response.statusCode} ${response.req.originalUrl} ${error} ${new Date() - startTime} ms`)
}

export const gmsRouteLogger = (request, response, next) =>{
  let startTime = new Date();
  console.info(`Request: ${request.method} ${request.originalUrl}`)
  response.on('finish',()=>logFn(response,startTime))
  response.on('close',()=>abortFn(response,startTime))
  response.on('error',(error)=>errorFn(response,error,startTime));
  response.set('X-Frame-Options', 'DENY');
  next();
}
