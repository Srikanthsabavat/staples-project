import React, { useState, useCallback } from 'react';
import PropTypes from 'prop-types';
import { useDispatch } from 'react-redux';
import { Column, Container } from 'staples-ui/dist/components/Grid/Grid';
import { Link } from 'staples-ui/dist/components/Link/Link';
import styled from 'styled-components';
import { linkTrack } from '../../common/analytics/redux/actions';
import { linkTrackModel } from '../../common/analytics/linkTrackModel';
import { GetPlatform } from "../utils/getPlatform";


const TermsandConditions = ({ programInfo, staticConstants }) => {
    const [readMoreVisible, setReadMoreVisible] = useState(true);
    const dispatch = useDispatch();
    
    const toggleReadMore = useCallback(() => {
        setReadMoreVisible((prev) => !prev);
    }, []);

    const handleKeyPress = useCallback((e) => {
        if (e.key === 'Enter' || e.key === ' ') {
            toggleReadMore();
        }
    }, [toggleReadMore]);

    const trackLink = useCallback((href, analyticsLinkName) => {
        const analyticsModel = linkTrackModel(href, analyticsLinkName);
        dispatch(linkTrack(analyticsModel));
    }, [dispatch]);

    const renderLink = useCallback((href, ariaLabel, text, analyticsLinkName, isTextBlack) => (
        <Link
            role="link"
            ariaLabel={ariaLabel}
            href={href}
            target="_blank"
            underline={!isTextBlack}
            color={isTextBlack ? 'black': 'link_blue'}
            onClick={() => trackLink(href, analyticsLinkName)}
            size='sm'
            customCSS={{textAlign: 'left'}}
        >
            {text}
        </Link>
    ), [trackLink]);

    const membership = programInfo?.membership;
    const consortiumType = programInfo?.consortiumType;
    const membershipHub = programInfo?.isMemberShipHub;
    const stringLink = GetPlatform.appendStringInAriaLabel();

    const renderTermsAndConditions = () => (
        <>
            <Heading>{`Staples® Plus Program Terms and Conditions`}</Heading>
            <TermsCondition>
                <span>
                    These Terms and Conditions (the "Terms") govern the Staples&reg; Plus
                    Program (the "Program"). Before becoming a member of the Program
                </span>
                {!readMoreVisible ? (
                    <>
                        <span>, please review these Terms. Please note that your use of the Staples.com website is also governed by the </span>
                        {renderLink(staticConstants.tandCLink, `${stringLink} Terms and Conditions`, 'Terms and Conditions', 'dotcomterms&conditionsLink', false)}
                        <span> and Privacy Policy. </span>
                        {renderLink(staticConstants.allTandClink, `${stringLink} See all terms and conditions`, 'See all terms and conditions', 'dotcomAllterms&conditionsLink', false )}
                    </>
                ) : (
                    <ReadMore
                        onClick={toggleReadMore}
                        onKeyUp={handleKeyPress}
                        tabIndex="0"
                        role="presentation"
                        aria-label={`${stringLink} Read more terms and conditions`}
                    >
                        ...<TermsConditionOption> Read more</TermsConditionOption>
                    </ReadMore>
                )}
            </TermsCondition>
        </>
    );

    const renderPremiumTermsLink = (href) => (
        <Heading>
            {renderLink(href, `${stringLink} Staples Premium Program Terms and Conditions`, 'Staples® Premium Program Terms and Conditions', 'terms&conditionsLink', true)}
        </Heading>
    );

    return (
        <Container noMargin>
            <Column spanXS={12} spanSM={12} spanMD={12} spanLG={12} noMargin>
                {membershipHub || (membership && membership.membershipType === "REWARDSPLUS")
                    ? renderTermsAndConditions()
                    : consortiumType === "PREMIUM PPP"
                        ? renderPremiumTermsLink(staticConstants.priceMatchPremiumTandCLink)
                        : renderPremiumTermsLink(staticConstants.premiumTandCLink)
                }
            </Column>
        </Container>
    );
};

TermsandConditions.defaultProps = {
    programInfo: {},
    staticConstants: {},
    linkTrack: () => {}
};

TermsandConditions.propTypes = {
    programInfo: PropTypes.object,
    staticConstants: PropTypes.object,
    linkTrack: PropTypes.func
};

export default TermsandConditions;

const Heading = styled.div`
  font-size: 13px;
  font-weight: bold;
  padding: 10px;
`;

const TermsCondition = styled.div`
    font-size: 11px;
    padding: 15px 0px;
    padding: 10px;
`;

const ReadMore = styled.span`
  cursor: pointer;
  text-decoration: underline;
`;

const TermsConditionOption = styled.span`
     font-weight: bold;
`;

