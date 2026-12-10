import {
	INVOKE_ANALYTICS,
	CONTENT_LOADING,
	LINK_TRACK
}
	from './actionTypes'

export function callAnalytics(model) {
	return {
		type: INVOKE_ANALYTICS,
		payload: model
	}
}

export function contentLoading() {
	return {
		type: CONTENT_LOADING
	}
}

export function linkTrack(model){
	return{
		type: LINK_TRACK,
		payload: model
	}
}