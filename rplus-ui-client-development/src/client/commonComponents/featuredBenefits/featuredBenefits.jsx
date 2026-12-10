import React, { useCallback, useMemo } from 'react';
import PropTypes from 'prop-types';
import { useDispatch } from 'react-redux';
import { useRouter } from '@ecuf/common/lib/router';
import get from 'lodash/get';
import map from 'lodash/map';
import isEmpty from 'lodash/isEmpty';
import styled from 'styled-components';
import { mixinBreakpoint } from 'staples-ui/dist/styles/spacing';
import { Row, Column, Container } from 'staples-ui/dist/components/Grid/Grid';
import { Icon } from 'staples-ui/dist/components/Icon/Icon';
import { Link } from 'staples-ui/dist/components/Link/Link';
import { linkTrack } from '../../common/analytics/redux/actions';
import { linkTrackModel } from '../../common/analytics/linkTrackModel';
import { GetPlatform } from '../utils/getPlatform';
import { colors } from 'staples-ui/dist/styles/colors';
import { typography } from 'staples-ui/dist/styles/fonts';


const stringLink = GetPlatform.appendStringInAriaLabel();

export const Benefit = ({ featureBenefit, analyticsLinkTrack, isSBAPage }) => {
    const icon = (
        <Icon
            name={featureBenefit.icon}
            size={50}
            color={isSBAPage ? 'premium' : 'primary'}
        />
    );

    return (
        <Row span={12}>
            <Column spanXS={3} spanSM={3} spanMD={2} spanLG={2}>
                {isEmpty(featureBenefit.link) ? (
                    icon
                ) : (
                    <Link
                        tabIndex="-1"
                        target="_blank"
                        aria-hidden="true"
                        href={featureBenefit.link}
                        color="staples"
                        onClick={() =>
                            analyticsLinkTrack(
                                featureBenefit.link,
                                featureBenefit.analyticsLinkName
                            )
                        }
                    >
                        {icon}
                    </Link>
                )}
            </Column>

            <Column spanXS={9} spanSM={9} spanMD={10} spanLG={10}>
                <BenefitsRightSection>
                    {isSBAPage ? (
                        <BenefitsTitleSBA aria-hidden="true">
                            {featureBenefit.title}
                        </BenefitsTitleSBA>
                    ) : (
                        <BenefitsTitle aria-hidden="true">
                            {featureBenefit.title}
                        </BenefitsTitle>
                    )}

                    <div>{featureBenefit.content}</div>

                    {isSBAPage ? (
                        <BenefitsLinkSBA>
                            <LinkNM
                                role="presentation"
                                aria-label={`${stringLink} ${featureBenefit.adaLabel}`}
                                target="_blank"
                                color="staples"
                                href={featureBenefit.link}
                                onClick={() =>
                                    analyticsLinkTrack(
                                        featureBenefit.link,
                                        featureBenefit.analyticsLinkName
                                    )
                                }
                            >
                                {featureBenefit.addInfoLink}
                            </LinkNM>
                        </BenefitsLinkSBA>
                    ) : (
                        <BenefitsLink>
                            <LinkNM
                                role="presentation"
                                ariaLabel={`${stringLink} ${featureBenefit.adaLabel}`}
                                target="_blank"
                                color="staples"
                                href={featureBenefit.link}
                                onClick={() =>
                                    analyticsLinkTrack(
                                        featureBenefit.link,
                                        featureBenefit.analyticsLinkName
                                    )
                                }
                            >
                                {featureBenefit.addInfoLink}
                            </LinkNM>
                        </BenefitsLink>
                    )}
                </BenefitsRightSection>
            </Column>
        </Row>
    );
};

Benefit.propTypes = {
    featureBenefit: PropTypes.object.isRequired,
    analyticsLinkTrack: PropTypes.func.isRequired,
    isSBAPage: PropTypes.bool.isRequired,
};

const FeaturedBenefits = ({ featureBenefits }) => {
    // const breakPoint = getBreakpoint();
    // const renderDesktopComp = breakPoint === 'lg' || breakPoint === 'md' || breakPoint === 'sm';
    const featureBenefitsSLP = useMemo(() => featureBenefits.benefits, [featureBenefits]);
    const dispatch = useDispatch();
    const router = useRouter();
    const locationUrl = get(router, 'asPath', '');
    const isSBAPage = useMemo(() => locationUrl.indexOf('sbaBenefits') !== -1, [locationUrl]);
    const fourOrLess = featureBenefitsSLP.length <= 4;

    const analyticsLinkTrack = useCallback((href, analyticsLinkName) => {
        const analyticsModel = linkTrackModel(href, analyticsLinkName);
        dispatch(linkTrack(analyticsModel));
    }, [dispatch]);

    return (
        <Container id="benefits" customCSS={`background-color: ${colors.white};`}>
            <Title>Featured membership benefits</Title>
            <Column spanXS={12} spanSM={12} spanMD={12} spanLG={12}>
                <Row>
                    {map(featureBenefitsSLP, (item, index) => (
                        <Column key={index} spanXS={12} spanSM={6} spanMD={fourOrLess ? 6 : 4} spanLG={fourOrLess ? 6 : 4}>
                            <Benefit
                                key={index}
                                featureBenefit={item}
                                analyticsLinkTrack={() => analyticsLinkTrack(item.link, item.analyticsLinkName)}
                                isSBAPage={isSBAPage}
                            />
                        </Column>
                    ))}
                </Row>
            </Column>
        </Container>
    );
};

const LinkNM = (props) => <Link {...props} customCSS={'margin: 0;'} />;

FeaturedBenefits.defaultProps = {
    featureBenefits: {},
    membershipType: '',
};

FeaturedBenefits.propTypes = {
    featureBenefits: PropTypes.object,
    membershipType: PropTypes.string,
};

export default FeaturedBenefits;

const BenefitsTitle = styled.div`
    font-family: ${typography.type.base};
    font-size: 15px;
    font-weight: bold;
    line-height: 1.2;
    margin: 0 0 15px 0;
`;

const BenefitsTitleSBA = styled(BenefitsTitle)``;

const BenefitsLink = styled.div`
    display: flex;
    margin: 20px 0;
    padding: 0;
`;

const BenefitsLinkSBA = styled(BenefitsLink)`
    color: ${colors.premium};
`;

const BenefitsRightSection = styled.div`
  margin-bottom: 20px;
`;

const Title = styled.h2`
    padding: 40px;
    text-align: center;
    font-size: 22px;
    line-height: 26px;


    ${mixinBreakpoint('sm', `
        padding: 20px;
    `)}
`;
