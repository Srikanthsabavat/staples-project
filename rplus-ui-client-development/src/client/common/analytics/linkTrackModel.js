import { prop73 } from './constants'

export const linkTrackModel = (href, analyticsLinkName) => {
  const analyticsModel = {};
  analyticsModel.methodType = 'linkTrack'
  analyticsModel.model = {
    type: 'LINK_TRACK',
    payload: {
      linkTo: href,
      text: prop73[analyticsLinkName] ? prop73[analyticsLinkName]: analyticsLinkName  
    }
  }
  return analyticsModel
}