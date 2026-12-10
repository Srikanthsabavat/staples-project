

export const linkTrack = (message, linkTo='/') => {
    if (typeof window !== 'undefined') {
        try {
            window.ae?.adapter?.linkTrack?.({
                type: 'GENERIC_LINK',
                payload: {
                    linkTo,
                    text: message
                }
            });
        } catch (error) {
            console.warn(`Loyalty analytics: window.ae.adapter.linkTrack() (message: ${message}, linkTo: ${linkTo}) failed:`, error);
        }
    }
};
