import React, { useCallback } from 'react';
import PropTypes from 'prop-types';
import { useSelector, useDispatch } from 'react-redux';
import { Link } from 'staples-ui/dist/components/Link/Link';
// import styles from './programDetails1.scss';
import { PGLayout, PGTitle, PGValue, PGLink, PGRow, PGColumn } from './programDetailsDotcom.styles';

import { toggleCancelMembership } from '../redux/actions';
import { getCancelMembershipSuccess, getConstants } from '../../plusBenefits/redux/selectors/site';
import { changeDateToMDY, getTermEndDate } from '../utils/dateFormat';
import CancelMembership from './cancelMembership';
import { linkTrack } from '../../common/analytics/redux/actions';
import { linkTrackModel } from '../../common/analytics/linkTrackModel';
import { GetPlatform } from "../utils/getPlatform";


const ProgramDetailsDotcom = ({ programInfo }) => {

	const dispatch = useDispatch();

	const staticConstants = useSelector(state => getConstants(state));
	const cnclMbrshpRes = useSelector(state => getCancelMembershipSuccess(state));

	const analyticsLinkTrack = useCallback((href, analyticsLinkName) => {
		const analyticsModel = linkTrackModel(href, analyticsLinkName);
		dispatch(linkTrack(analyticsModel));
	}, [dispatch]);

	const openCnclMemship = (href, analyticsLinkName) => {
		analyticsLinkTrack(href, analyticsLinkName);
		dispatch(toggleCancelMembership(true));
	};


	return (
		<>
			<PGRow>
				<PGColumn spanXS={12} spanSM={12} spanMD={4} spanLG={4} border>
					<PGLayout border>
						<PGTitle>{staticConstants?.programDetails?.membershipType}</PGTitle>
						<PGValue>
							{programInfo?.membership?.membershipType !== 'REWARDSPLUS'
								? programInfo?.membership?.membershipType === 'PREMIUM'
									? 'Staples Premium'
									: 'Staples Select'
								: 'Staples Plus'}
						</PGValue>
					</PGLayout>
				</PGColumn>

				<PGColumn spanXS={12} spanSM={12} spanMD={4} spanLG={4} border>
					<PGLayout >
						<PGTitle>{staticConstants.programDetails.memberSince}</PGTitle>
						<PGValue>
							{programInfo?.membership?.joinDate && changeDateToMDY(programInfo.membership.joinDate)}
						</PGValue>

						{programInfo?.savings?.map((item) =>
							item.type === 'LTS' && (
								<React.Fragment key={item.type}>
									<PGTitle>
										{staticConstants.programDetails.lifetimeSavings}
									</PGTitle>

									<PGValue>
										${Math.round(item.amount).toLocaleString('en')}
									</PGValue>
								</React.Fragment>
							)
						)}

						{programInfo?.membership?.membershipType === 'REWARDSPLUS' ? (
							<React.Fragment>
								<PGTitle>{staticConstants.programDetails.renewDate}</PGTitle>
								<PGValue>
									{programInfo?.membership?.currentTermEndDate && changeDateToMDY(programInfo.membership.currentTermEndDate)}
								</PGValue>
							</React.Fragment>
						) : programInfo?.membership?.currentTermEndDate && (
							<React.Fragment>
								<PGTitle>{staticConstants.programDetails.renewDate}</PGTitle>
								<PGValue>
									{getTermEndDate(programInfo.membership.currentTermEndDate)}
								</PGValue>

								<PGTitle>{staticConstants.programDetails.expirationDate}</PGTitle>
								<PGValue>{changeDateToMDY(programInfo.membership.currentTermEndDate)}</PGValue>
							</React.Fragment>
						)}
					</PGLayout>
				</PGColumn>

				<PGColumn spanXS={12} spanSM={12} spanMD={4} spanLG={4}>
					<PGLayout>
						<PGLink>
							<Link role="link"
								underline
								color="black"
								ariaLabel={`${GetPlatform.appendStringInAriaLabel()} ${staticConstants.programDetails.manageCards}`}
								href={staticConstants.programDetails.manageCardsLink}
								onClick={() => analyticsLinkTrack(staticConstants.programDetails.manageCardsLink, 'manageCards')}>
								{staticConstants.programDetails.manageCards}
							</Link>
						</PGLink>

						<PGLink>
							<Link role="link"
								underline
								color="black"
								ariaLabel={`${GetPlatform.appendStringInAriaLabel()} ${staticConstants.programDetails.managePicks}`}
								href={staticConstants.programDetails.managePicksLink}
								onClick={() => analyticsLinkTrack(staticConstants.programDetails.managePicksLink, 'managePicks')}>
								{staticConstants.programDetails.managePicks}
							</Link>
						</PGLink>

						{(
							(programInfo?.membership?.membershipStatus !== 'NOT_A_MEMBER') &&
							(!cnclMbrshpRes?.status || cnclMbrshpRes.status !== 'success')
						) && (
								<PGLink>
									<Link role="link"
										tabIndex="0"
										underline
										color="black"
										ariaLabel={`${GetPlatform.appendStringInAriaLabel()} ${staticConstants.programDetails.cancelMemButton}`}
										href={staticConstants.programDetails.cancelMemLink}
										onClick={() => openCnclMemship(staticConstants.programDetails.cancelMemLink, 'cancelMembership')}>
										{staticConstants.programDetails.cancelMemButton}
									</Link>
								</PGLink>
							)}
					</PGLayout>
				</PGColumn>

			</PGRow>
			<CancelMembership />
		</>
	);
};

ProgramDetailsDotcom.propTypes = {
	programInfo: PropTypes.object,
	staticConstants: PropTypes.object,
	cnclMbrshpRes: PropTypes.object
};

export default ProgramDetailsDotcom;
