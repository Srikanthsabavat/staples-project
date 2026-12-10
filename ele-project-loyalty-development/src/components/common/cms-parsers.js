import React from 'react';
import styled from 'styled-components';
import { Link } from 'staples-ui';
import { typography } from 'staples-ui/dist/styles/fonts';

/**
 * Parsing Rules:
 *
 * H1: for each headliner, h1 is headlinerMain[0].headlinerBlock[]. headlinerstyle == Bold can be ignored.
 *
 * subHeadliner[]: Everything else
 *
 * H2: headlinerMain with single element, with a single headlinerBlock element, with a Bold headlinerstyle, and headlinertext is of format '<Number>. ...'
 *
 * H3: Same as for H2, but does not begin with number
 *
 * Unordered List: headlinerMain arrays with a headlinerMainstyle of 'UnorderedList': the headlinerMain array represents a <li> element, and all sequential siblings are to go within a <ul> element.
 *
 * headlinerMain otherwise represents a paragraph:
 *     multiple headlinerMain elements imply line breaks within same paragraph\
 *     each headlinerBlock element represents a block of content in the same paragraph line
 *     each headlinerBlock will have a headlinertext and 0, 1, or multples headlinerstyle values
 *     headlinestyle values include:
 *         Underline
 *         Bold
 *         Superscript
 *         Hyperlink
 *     for Hyperlink style elements, there is also headlinerdestinationURL and headlinertargetWindow
 *         headlinerdestinationURL, when starting with https://www.staples.com, can just parse the path. ex: https://www.staples.com/hc?id=52e40651-0852-4ad7-a532-45017c287d50 becomes /hc?id=52e40651-0852-4ad7-a532-45017c287d50, and https://www.staples.com becomes /.
 *         headlinertargetWindow: 'same-page' -- just navigate; otherwise, create new tab
 *
 */

export const parseArticle = (data) => {
    const cmsContent = [];
    if (data) {
        cmsContent.push((
            <Header>{data.headliner?.[0].headlinerMain?.[0]?.headlinerBlock?.[0]?.headlinertext}</Header>
        ));
        let list = null;
        data.subHeadliner?.forEach?.(({ headlinerMain, headlinerMainstyle }) => {
            if (headlinerMainstyle?.includes('UnorderedList')) {
                list = list ?? [];
                list.push(parseListItem(headlinerMain));
            }
            else {
                if (list) {
                    cmsContent.push(<List>{list}</List>);
                    list = null;
                }
                cmsContent.push(parseSection(headlinerMain));
            }
        });
    }
    return <CmsArticle>{cmsContent}</CmsArticle>;
};

export const parseSectionContent = (headlinerMain, altStyleTransforms) => (
    headlinerMain?.reduce((elements, { headlinerBlock }, index) => {
        if (index > 0) {
            elements.push(<br />);
        }
        elements.push(parseLine(headlinerBlock, altStyleTransforms));
        return elements;
    }, [])
);

const parseSection = (headlinerMain) => {
    // is H2 or H3?
    if (headlinerMain?.length === 1 && headlinerMain[0].headlinerBlock?.length === 1 && headlinerMain[0].headlinerBlock[0].headlinerstyle?.length === 1 && headlinerMain[0].headlinerBlock[0].headlinerstyle[0] === 'Bold') {
        const text = headlinerMain[0].headlinerBlock[0].headlinertext;
        const HeaderX = /^\d*\./.test(text) ? SubHeader : Topic;
        return <HeaderX>{text}</HeaderX>;
    }

    return (
        <p>
            {parseSectionContent(headlinerMain)}
        </p>
    );
};

const parseListItem = (headlinerMain) => (
    <li>{parseLine(headlinerMain[0].headlinerBlock)}</li>
);

const hrefTransform = (href) => {
    const home = 'https://(?:www.)?staples.com';
    if (new RegExp(`^${home}$`).test(href)) {
        return '/';
    }
    return href.match(new RegExp(`^${home}(/.*)`))?.[1] ?? href;
};

// eslint-disable-next-line react/prop-types
const StyleLink = ({ children, headlinerdestinationURL, headlinertargetWindow }) => (
    <Link
        href={headlinerdestinationURL && hrefTransform(headlinerdestinationURL ?? '')}
        target={headlinertargetWindow === 'same-page' ? '_self' : '_blank'}
        customCSS={'margin: 0;'}
    >
        {children}
    </Link>
);

const Underline = styled.span`
    text-decoration: underline;
`;

const Superscript = styled.sup``;

const Bold = styled.strong``;

const Italics = styled.em``;

const styleTransforms = {
    Hyperlink: StyleLink,
    Underline: Underline,
    Superscript: Superscript,
    Bold: Bold,
    Italics: Italics
};

const parseLine = (headlinerBlock, altStyleTransforms={}) => {
    const lineStyleTransforms = { ...styleTransforms, ...altStyleTransforms };
    const spans = (headlinerBlock?.map?.(({ headlinertext, headlinerstyle, ...others }) => {
        let span = headlinertext;
        headlinerstyle?.forEach?.((style) => {
            const Transform = lineStyleTransforms[style] || React.Fragment;
            span = <Transform {...others}>{span}</Transform>;
        });
        return span;
    }));

    return spans;
};


const CmsArticle = styled.article`
    strong {
        font-weight: normal;
        font-family: ${typography.type.motiva_bold};
    }

    em {
        font-style: normal;
        font-family: ${typography.type.motiva_italic};
    }

    strong em, em strong {
        font-family: ${typography.type.motiva_bold_italic};
    }
`;

const Header = styled.h1`
    font-size: 18px;
`;

const SubHeader = styled.h2`

`;

const Topic = styled.h3`

`;

const List = styled.ul`

`;
