import React, { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import get from "lodash/get";
import PropTypes from 'prop-types';
import { Container } from 'staples-ui/dist/components/Grid/Grid';
import { NotificationBubble } from 'staples-ui/dist/components/NotificationBubble/NotificationBubble';
import loadable from '@ecuf/common/src/components/dynamic';
import {
	PlusBenefits
} from './Home.styles'
import AlertNotification from '../../commonComponents/alert-notification/alert-notification';
import BenefitsNavBar from "../../commonComponents/benefitsNavbar/benefitsNavbar";
import ProgramDetailsDotcom from "../../commonComponents/programDetails/programDetailsDotcom";
import FeaturedBenefits from "../../commonComponents/featuredBenefits/featuredBenefits";
import {
	getProgramInfo,
	getConstants,
	getMembershipInfo,
	getCnclMbrshpNotify
} from './../redux/selectors/site';
import {
	fetchGlobalMembershipDetails,
	toggleCnclMbrshpNotify
} from '../redux/actions';
import { dotcomAnalytics } from '../../common/analytics/dotcomAnalytics';
import analytics from '../../common/analytics/analytics';
import { NotificationLayout } from '../../commonComponents/alert-notification/alert-notification.styles';

const CustomPickCarousel = loadable(() => import(/* webpackChunkName: "custompick-carousel" */'../../commonComponents/carousel/carousel'));
const TermsandConditions = loadable(() => import(/* webpackChunkName: "terms-conditions" */'../../commonComponents/termsandcons/termsandcons'));

const HomeSLPContent = () => {
	const dispatch = useDispatch();

	const programInfo = useSelector(state => getProgramInfo(state.plusBenefitsState));
	const membershipInfo = useSelector(state => getMembershipInfo(state.plusBenefitsState));
	const hasMembership = useSelector(state => getCnclMbrshpNotify(state.plusBenefitsState));
	const staticConstants = useSelector(state => getConstants(state.plusBenefitsState));
	const userContact = useSelector(state => get(state, "headerState.CISData.custAttrbs.USERCONTACT", {}));
	const [isLoading, setIsLoading] = React.useState(true);

	useEffect(() => {
		analytics.signalContentLoading();

		const req = {
			fromDate: "",
			toDate: ""
		};

		// Call the function directly inside useEffect
		fetchGlobalMembershipDetails(dispatch, req)
			.then((res) => {
				openNoMbrshpNotify(res?.progDetails);
			})
			.catch(error => {
				console.error("Error fetching membership details: ", error);
			})
			.finally(() => {
				setIsLoading(false);
				analytics.signalContentLoaded();
			});

		dotcomAnalytics.setPageAnalytics('plusbenefits');
	}, []);

	const openNoMbrshpNotify = (programInfo) => {
		const isActiveMembership = activeMembership(programInfo);
		dispatch(toggleCnclMbrshpNotify(isActiveMembership));
	};

	const handleScroll = (divId) => {
		const targetLoc = document.getElementById(divId);
		let topPos;

		if (divId === 'carousel' || divId === 'dashboard' || divId === 'benefits') {
			topPos = targetLoc.offsetTop - 90;
		}
		setTimeout(() => {
			window.scrollTo(25, topPos);
		}, 1000);
	};

	const activeMembership = (programInfo) => {
		return programInfo
			&& programInfo.membership
			&& programInfo.membership.membershipStatus
			&& programInfo.membership.membershipStatus !== "NOT_A_MEMBER"
			&& programInfo.membership.membershipStatus !== "EXPIRED";
	};

	const userName = { firstName: userContact.fname, lastName: userContact.lname };
	const tabsData = {
		tabs: [
			{ id: 1, name: 'Benefits', href: 'benefits', color: '#ddd' },
			{ id: 2, name: 'Custom Picks', href: 'carousel', color: '#ddd' }
		]
	};

	return (
		<PlusBenefits>
			<Container noMargin>
				{
					!isLoading && !hasMembership ?
						<NotificationLayout>
							<NotificationBubble
								isAnimate
								variant="warning"
								alignItem="right"
								customCSS={{ justifySelf: 'center', alignSelf: 'center' }}
							>{staticConstants.cancelMembershipNotification.message}</NotificationBubble>
						</NotificationLayout>
						:	<AlertNotification />
				}

				{
					activeMembership(programInfo)
					&& <BenefitsNavBar userContact={userName}
						tabsData={tabsData}
						onClick={handleScroll} />
				}

				{
					activeMembership(programInfo)
					&& <ProgramDetailsDotcom programInfo={programInfo} />
				}

				<FeaturedBenefits featureBenefits={staticConstants.featureBenefits}
					membershipType={membershipInfo && membershipInfo.membershipType} />

				{ !isLoading && hasMembership && <CustomPickCarousel /> }

			    <TermsandConditions
					programInfo={programInfo}
					staticConstants={staticConstants.termsandConditions} />

			</Container>
		</PlusBenefits>
	);
};

HomeSLPContent.defaultProps = {
	programInfo: {},
	membershipInfo: {},
	staticConstants: {},
	hasMembership: false,
	savings: [],
	errors: {},
	cnclMbrshpRes: {},
	userContact: {},
	membershipYearDetails: () => { },
	noMbrshpNotify: () => { }
};

HomeSLPContent.propTypes = {
	programInfo: PropTypes.object,
	membershipInfo: PropTypes.object,
	staticConstants: PropTypes.object,
	hasMembership: PropTypes.bool,
	savings: PropTypes.array,
	errors: PropTypes.object,
	cnclMbrshpRes: PropTypes.object,
	userContact: PropTypes.object,
	membershipYearDetails: PropTypes.func,
	noMbrshpNotify: PropTypes.func
};

export default HomeSLPContent;
