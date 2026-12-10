/* Function to load specific bundles based on the request object 
   Update regexArray object based on the page and custom bundle ::RC
*/
import { pathFinder } from '../server/pathfinder'
module.exports = (request)=>{
    let bundleObj = pathFinder(request)
    return bundleObj['bundleObj']
}
