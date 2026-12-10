import { rest } from 'msw';

const sampleSelected = {
    'offset': 0,
    'limit': 100,
    'total': 8,
    'results': [
        {
            'id': '1521775',
            'type': 'POINTS_FIXED',
            'details': {
                'name': 'Paper',
                'category': 'PAPER',
                'alternativeName': '',
                'alternativeDescription': '',
                'tags': [
                    'NEW'
                ],
                'startDate': '2023-03-24T04:00:00+00:00',
                'endDate': '2024-03-31T03:59:00+00:00',
                'digitalDescription': '15 points per $1',
                'digitalViewImage': '',
                'offerDisclaimer': 'Valid instore and online. Exclusions apply'
            },
            'subscribed': true
        },
        {
            'id': '1521772',
            'type': 'POINTS_FIXED',
            'details': {
                'name': 'Ink & Toner',
                'category': 'INK_AND_TONER',
                'alternativeName': '',
                'alternativeDescription': '',
                'tags': [
                    'NEW'
                ],
                'startDate': '2023-03-24T04:00:00+00:00',
                'endDate': '2024-03-31T03:59:00+00:00',
                'digitalDescription': '15 points per $1',
                'digitalViewImage': '',
                'offerDisclaimer': 'Valid instore and online. Exclusions apply'
            }
        },
        {
            'id': '1521778',
            'type': 'POINTS_FIXED',
            'details': {
                'name': 'Furniture',
                'category': 'FURNITURE',
                'alternativeName': '',
                'alternativeDescription': '',
                'tags': [
                    'NEW'
                ],
                'startDate': '2023-03-24T04:00:00+00:00',
                'endDate': '2024-03-31T03:59:00+00:00',
                'digitalDescription': '15 points per $1',
                'digitalViewImage': '',
                'offerDisclaimer': 'Valid instore and online. Exclusions apply'
            }
        },
        {
            'id': '1521777',
            'type': 'POINTS_FIXED',
            'details': {
                'name': 'Office Supplies',
                'category': 'OFFICE_SUPPLIES',
                'alternativeName': '',
                'alternativeDescription': '',
                'tags': [
                    'NEW'
                ],
                'startDate': '2023-03-24T04:00:00+00:00',
                'endDate': '2024-03-31T03:59:00+00:00',
                'digitalDescription': '15 points per $1',
                'digitalViewImage': '',
                'offerDisclaimer': 'Valid instore and online. Exclusions apply'
            }
        },
        {
            'id': '1521769',
            'type': 'POINTS_FIXED',
            'details': {
                'name': 'Food & Breakroom',
                'category': 'BREAKROOM',
                'alternativeName': '',
                'alternativeDescription': '',
                'tags': [
                    'NEW'
                ],
                'startDate': '2023-03-24T04:00:00+00:00',
                'endDate': '2024-03-31T03:59:00+00:00',
                'digitalDescription': '15 points per $1',
                'digitalViewImage': '',
                'offerDisclaimer': 'Valid instore and online. Exclusions apply'
            }
        },
        {
            'id': '1521776',
            'type': 'POINTS_FIXED',
            'details': {
                'name': 'Cleaning & Facilities',
                'category': 'CLEANING_SUPPLIES',
                'alternativeName': '',
                'alternativeDescription': '',
                'tags': [
                    'NEW'
                ],
                'startDate': '2023-03-24T04:00:00+00:00',
                'endDate': '2024-03-31T03:59:00+00:00',
                'digitalDescription': '15 points per $1',
                'digitalViewImage': '',
                'offerDisclaimer': 'Valid instore and online. Exclusions apply'
            }
        },
        {
            'id': '1521770',
            'type': 'POINTS_FIXED',
            'details': {
                'name': 'Shipping Supplies',
                'category': 'SHIPPING_SUPPLIES',
                'alternativeName': '',
                'alternativeDescription': '',
                'tags': [
                    'NEW'
                ],
                'startDate': '2023-03-24T04:00:00+00:00',
                'endDate': '2024-03-31T03:59:00+00:00',
                'digitalDescription': '15 points per $1',
                'digitalViewImage': '',
                'offerDisclaimer': 'Valid instore and online. Exclusions apply'
            }
        },
        {
            'id': '1521773',
            'type': 'POINTS_FIXED',
            'details': {
                'name': 'Technology',
                'category': 'TECHNOLOGY',
                'alternativeName': '',
                'alternativeDescription': '',
                'tags': [
                    'NEW'
                ],
                'startDate': '2023-03-24T04:00:00+00:00',
                'endDate': '2024-03-31T03:59:00+00:00',
                'digitalDescription': '15 points per $1',
                'digitalViewImage': '',
                'offerDisclaimer': 'Valid instore and online. Exclusions apply'
            }
        }
    ]
};

export default [
    // rest.get('/demo/session/api/slpOffersProxy/getFavorites',
    //     (req, res, ctx) => res(ctx.json(sampleFavorite))),
    rest.get('/demo/session/api/slpFavoritesProxy/selectedFavorites',
        (req, res, ctx) => res(ctx.json(sampleSelected))),
    rest.post('/demo/session/api/slpFavoritesProxy/manageFavorites',
        (req, res, ctx) => {
            console.log("Post req:", req);
            const result = {};
            if (req.body.subscribeOfferIds) {
                result.subscribeFavoritesRespone = { success: true };
            }
            if (req.body.unSubscribeIds) {
                result.unsubscribeFavoritesRespone = { success: true };
            }
            return res(ctx.json(result));
        })
];
