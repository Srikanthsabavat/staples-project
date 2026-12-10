import {
	INVOKE_ANALYTICS,
	LINK_TRACK,
	CONTENT_LOADING
}
	from './actionTypes'
import analytics from '../analytics'

export const analyticsMiddleware = () => (next) => (action) => {
	switch (action.type) {
		case INVOKE_ANALYTICS:
			analytics._invokeAdapter(action.payload);

			setTimeout(() => {
				analytics.setGlobalCart(action.payload);
			}, 1000)
			break

		case LINK_TRACK:
			analytics._invokeAdapter(action.payload);
			break

		case CONTENT_LOADING:
			analytics.signalContentLoading();
	}
	return next(action);
}