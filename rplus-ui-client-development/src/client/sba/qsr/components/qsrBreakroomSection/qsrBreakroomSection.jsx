import React, { useCallback, useEffect, useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import Link from '@ecuf/common/src/components/link';
import { Icon } from 'staples-ui/dist/components/Icon/Icon';
import { Column } from 'staples-ui/dist/components/Grid/Grid';
import map from "lodash/map";

import styles from './qsrBreakroomSection.scss';
import uiStyles from 'staples-ui/dist/styles/colors';
import sbaUtils from '../../../common/utils/sbaUtils';
import infoIcon from "../../images/infoicon.png";
import { showLorPopup, showPppPopup } from "../../redux/actions";
import { GetPlatform } from "../../../../commonComponents/utils/getPlatform";
import { linkTrack } from '../../../../common/analytics/redux/actions';
import { linkTrackModel } from '../../../../common/analytics/linkTrackModel';
import ImportedImage from '@euf/ele-loyalty/src/components/common/imported-image';


const SavingsBreakdown = () => {
	const dispatch = useDispatch();

	const { savingsBreakdown, membershipType, totalSpend, lorPopup, pppPopup } = useSelector((state) => ({
		savingsBreakdown: state.qsr.savingsBreakdown,
		membershipType: state.qsr.membershipType,
		totalSpend: state.qsr.totalSpend,
		lorPopup: state.qsr.lorPopup,
		pppPopup: state.qsr.pppPopup,
	}));

	const [popupState, setPopupState] = useState({ lorPopup, pppPopup });

	useEffect(() => {
		setPopupState({ lorPopup, pppPopup });
	}, [lorPopup, pppPopup]);

	const isPremium = () => membershipType==="PREMIUM";

		const getAntTxt = (antTxt) => {
		if (membershipType) {
			if (membershipType == 'PREMIUM') {
				return "Premium" + antTxt
			} else if (membershipType == 'SELECT') {
				return "Select" + antTxt
			}
		} else {
			return ""
		}
	}
		
	const analyticsLinkTrack = useCallback((href, analyticsLinkName) => {
		if (analyticsLinkName) {
			analyticsLinkName = analyticsLinkName.trim().toUpperCase().replace(/\s/g, '');
		}
		const analyticsModel = linkTrackModel(href, analyticsLinkName);
		dispatch(linkTrack(analyticsModel));
	}, [dispatch]);

	const togglePopup = useCallback(
		(popupType, status) => {
			if (popupType === 'lor') dispatch(showLorPopup(status));
			if (popupType === 'ppp') dispatch(showPppPopup(status));
		},
		[dispatch]
	);

	const handleKeyUp = useCallback((e, closePopup, showPopup) => {
		if (e.key === 'Escape') closePopup();
		else if (e.key === 'Enter' || e.key === ' ') showPopup();
	}, []);

	const renderContent = useCallback(
		(item, index) => {
			const stringLink = GetPlatform.appendStringInAriaLabel();
			switch (item.type) {
				case 'quarterSavings':
					return (
						<div key={index} className={`${styles.savingSec} ${styles.savingSecQtr}`}>
							<div className={`${styles.savingsTitle} ${styles.savQtrTxt}`}>
								<span role="heading" aria-level="3">{item.value.title}</span>
							</div>
							<div className={`${styles.savingsVal} ${styles.savQtrValue}`}>
								<span>${sbaUtils.roundValue(item.value.value)}</span>
							</div>
						</div>
					);
				case 'lor':
					return (
						<div key={index} className={styles.savingSec}>
							<div className={styles.savingsTitle}>
								<span role="heading" aria-level="3">{item.value.title}</span>
								<div className={styles.infoIconCont}>
									<div
										role="presentation"
										tabIndex="0"
										aria-label="tooltip Large Order Discounts savings"
										onClick={() => togglePopup('lor', true)}
										onKeyUp={(e) => handleKeyUp(e, () => togglePopup('lor', false), () => togglePopup('lor', true))}
										className={styles.infoIcon}
									>
										<ImportedImage loadedImage={infoIcon} alt="more info" />
									</div>
									{popupState.lorPopup && (
										<div className={styles.qssPopup}>
											<div className={styles.closeButton}
												onClick={() => togglePopup('lor', false)}
												onKeyUp={(e) => handleKeyUp(e, () => togglePopup('lor', false))}
											>
												<div tabIndex="0" aria-label="close tooltip">
													<span aria-hidden="true">
														<Icon name="close" size={14} color="medium_gray" role="none" />
													</span>
												</div>
											</div>
											<div className={styles.qssPopupTitle}>Large Order Discount</div>
											<div className={styles.qssPopupDesc}>3% discount on orders over $250</div>
										</div>
									)}
								</div>
							</div>
							<div className={styles.savingsVal}>
								<span>${sbaUtils.roundValue(item.value.value)}</span>
								<div className={styles.savsubTitle} dangerouslySetInnerHTML={{ __html: item.value.subValue }} />
							</div>
						</div>
					);
				case 'ppp':
					return (
						<div key={index} className={styles.savingSec}>
							<div className={styles.savingsTitle}>
								<span role="heading" aria-level="3">{item.value.title}</span>
								<div className={styles.infoIconCont}>
									<div
										tabIndex="0"
										aria-label="tooltip Proactive Price Protection refunds"
										onClick={() => togglePopup('ppp', true)}
										onKeyUp={(e) => handleKeyUp(e, () => togglePopup('ppp', false), () => togglePopup('ppp', true))}
										className={styles.infoIcon}
									>
										<ImportedImage loadedImage={infoIcon} alt="more info" />
									</div>
									{popupState.pppPopup && (
										<div className={`${styles.qssPopup} ${styles.ppp}`}>
											<div className={styles.closeButton}
												onClick={() => togglePopup('ppp', false)}
												onKeyUp={(e) => handleKeyUp(e, () => togglePopup('ppp', false))}
											>
												<div tabIndex="0" aria-label="close tooltip">
													<span aria-hidden="true">
														<Icon name="close" size={14} color="medium_gray" role="presentation" />
													</span>
												</div>
											</div>
											<div className={styles.qssPopupTitle}>Proactive Price Protection</div>
											<div className={styles.qssPopupDesc}>
												We actively check that you're getting the lowest price and will refund you the difference if our prices are higher.
											</div>
										</div>
									)}
								</div>
							</div>
							<div className={styles.savingsVal}>
								<span>${sbaUtils.roundValue(item.value.value)}</span>
								<div className={styles.savsubTitle} dangerouslySetInnerHTML={{ __html: item.value.subValue }} />
							</div>
						</div>
					);
					
				case 'otherben':
					return <div className={styles.savingSec}>
						<div className={styles.savingsTitle}>
							<span role="heading" aria-level="3">{item.value.title}</span>
						</div>
						<div className={styles.savingsVal}>
							<span>${sbaUtils.roundValue(item.value.value)}</span>
						</div>
					</div>

				case 'shopben':
					return <div className={styles.savingSec}>
						<div className={styles.savingsTitle}>
							<span role="heading" aria-level="3">{item.value.title}</span>
						</div>
						<div className={`${styles.savingsVal} ${styles.shoppylinks}`}>
							{map(item.value.item, (link) => (
								<div className={styles.shopLinksCont}>
									<Link target="_blank"
										tabindex="0"
										role="presentation"
										aria-label={`${stringLink} ${link.title}`}
										className={`${styles.anchorlink} ${styles.shoplinks}`}
										href={link.link}
										onClick={() => analyticsLinkTrack("/", getAntTxt(link.title))} >{link.title}
										<span className={styles.caretRight} aria-hidden="true">
											<Icon name='caret_right' size={9} color='premium'></Icon>
										</span>
									</Link>
								</div>
							))}
						</div>
					</div>
				default:
					return null;
			}
		},
		[popupState, handleKeyUp, togglePopup]
	);

	return (
		<Column spanXS={12} spanSM={12} spanMD={12} spanLG={12}>
			{savingsBreakdown && savingsBreakdown.length > 0 && (
				<div className={styles.qsrSavingBreakDwon}>
					<h2 className={`${styles.title} ${isPremium() ? styles.premium :""}`}>
						Savings Breakdown<br />
						{totalSpend?.title && (
							<div className={styles.totalSpend}>
								<span>{totalSpend.title}: </span>
								<span>${sbaUtils.roundValue(totalSpend.value)}</span>
							</div>
						)}
					</h2>
					<div className={`${uiStyles?.colors?.light_gray_1} ${isPremium() ? styles.premium:''} ${styles.savingsBreakdown}`}>
						{savingsBreakdown.map((item, index) => renderContent(item, index))}
					</div>
				</div>
			)}
		</Column>
	);
};

export default SavingsBreakdown;

