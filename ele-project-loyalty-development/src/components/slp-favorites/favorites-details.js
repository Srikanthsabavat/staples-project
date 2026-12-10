import React from 'react';
import PropTypes from 'prop-types';
import styled from 'styled-components';
import { mixinBreakpoint } from 'staples-ui/dist/styles/spacing';
import { typography } from 'staples-ui/dist/styles/fonts';
import { Accordion, CircleIcon } from 'staples-ui';
import { tokens } from 'staples-ui/dist/styles/tokens';

const getExpiration = (favorite) => (
    favorite.subscriptionEndDate ? <Expiration>Updates on {new Date(favorite.subscriptionEndDate).toLocaleDateString()}</Expiration> : null
);

const BigFont = styled.div`
    font-size: 16px;
    line-height: 24px;

    ${mixinBreakpoint('xs', `
        font-size: 14px;
        line-height: 20px;
    `)}
`;

const LittleFont = styled.div`
    font-size: 14px;
    line-height: 20px;

    ${mixinBreakpoint('xs', `
        font-size: 12px;
        line-height: 16px;
    `)}
`;

const Container = styled.div`
    h3 {
        font-size: 20px;
        line-height: 28px;
        font-family: ${typography.type.motiva_bold};

        ${mixinBreakpoint('xs', `
            font-size: 18px;
            line-height: 24px;
        `)}
    }
`;

const AccordionContainer = styled.div`

`;

const FavoriteHeader = styled(BigFont)`
    display: flex;
    gap: 8px;
    font-family: ${typography.type.motiva_medium};
`;

const FavoriteBody = styled.div`
    display: flex;
    flex-direction: column;
    gap: 16px;
    padding-top: 8px;
`;

const BodyTop = styled(BigFont)`
    display: flex;
    align-items: center;
    gap: 12px;
    color: ${tokens.color_text_brand};
    font-family: ${typography.type.motiva_medium};
`;

const IncludesList = styled(LittleFont)`
    display: flex;
    flex-direction: column;
    font-family: ${typography.type.motiva_medium};
    gap: 4px;

    ul {
         font-family: ${typography.type.motiva_light};
    }
`;

const Expiration = styled(LittleFont)`
    font-family: ${typography.type.motiva_medium};
`;

const CategoryDisclaimer = styled(LittleFont)`
        font-family: ${typography.type.motiva_light};

        strong {
            font-family: ${typography.type.motiva_medium};
        }
`;

const FavoritesDetails = ({ favorites=[] }) => (
    <Container>
        <h3>See what&apos;s included in each category</h3>
        <AccordionContainer>
            <Accordion maxWidth={'100%'} customCSS={'>li {padding: 0;} >li::before {content: \'\';}'}>
                {favorites.map((favorite) => (
                    <Accordion.Item eventKey={favorite.id} key={favorite.id}>
                        <Accordion.Header>
                            <FavoriteHeader>
                                {favorite.subscribed && (
                                    <CircleIcon color={'color_icon_brand'} iconColor={'white'} name={'check'} size={10} />
                                )}
                                <span>{favorite.details.name}</span>
                            </FavoriteHeader>
                        </Accordion.Header>
                        <Accordion.Body>
                            <FavoriteBody>
                                <BodyTop>
                                    {/* Outline only, no fill: brand red (#E42A11) when selected, black when not */}
                                    <CircleIcon
                                        color={'transparent'}
                                        iconColor={favorite.subscribed ? 'color_icon_brand' : 'black'}
                                        name={favorite.details.iconName}
                                        size={56}
                                        customCSS={'background-color: transparent;'}
                                    />
                                    <span>{`Earn an extra ${favorite.details.alternativeDescription} on this category.`}</span>
                                </BodyTop>
                                <IncludesList>
                                    <span>{`Earn more on the following ${favorite.details.name.toLowerCase()} products:`}</span>
                                    <ul>
                                        {favorite.details.includedList.split(', ').map((item, index) => (
                                            <li key={index}>{item}</li>
                                        ))}
                                    </ul>
                                </IncludesList>
                                {favorite?.details?.excludedList && <CategoryDisclaimer>
                                    <span>{`Excludes: ${favorite?.details?.excludedList}`}</span>
                                </CategoryDisclaimer>}
                                {getExpiration(favorite)}
                                <CategoryDisclaimer>
                                    <strong>Details:&nbsp;</strong>
                                    <span>{favorite.details.offerDisclaimer}</span>
                                </CategoryDisclaimer>
                            </FavoriteBody>
                        </Accordion.Body>
                    </Accordion.Item>
                ))}
            </Accordion>
        </AccordionContainer>
    </Container>
);

export default FavoritesDetails;

FavoritesDetails.propTypes = {
    favorites: PropTypes.arrayOf(PropTypes.object),
};
