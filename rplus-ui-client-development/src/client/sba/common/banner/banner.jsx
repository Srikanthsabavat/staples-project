import React from "react";
import { useDispatch } from "react-redux";
import Link from "@ecuf/common/src/components/link";
import { Row, Column} from 'staples-ui/dist/components/Grid/Grid';
import map from "lodash/map";
import { GetPlatform } from "../../../commonComponents/utils/getPlatform";
import { imageFocus } from "../utils/imageURLNotFocussed";
import { linkTrackModel } from "../../../common/analytics/linkTrackModel";
import { AlignCenter, BannerImage } from "./banner.styles";

const Banner = ({ bannerArray, linkTrack }) => {
  const dispatch = useDispatch();

  const analyticsLinkTrack = (href, analyticsLinkName) => {
    const analyticsModel = linkTrackModel(href, analyticsLinkName);
    dispatch(linkTrack(analyticsModel));
  };

  const stringLink = GetPlatform.appendStringInAriaLabel();

  return (
    <Row>
      <Column span={12}>
        {bannerArray && bannerArray.length > 0 && (
          <AlignCenter>
            {map(bannerArray, (item, index) =>
              item.link !== null && item.link !== undefined ? (
                <Link
                  aria-label={`${stringLink} ${item.altText}`}
                  role="presentation"
                  target="_blank"
                  key={`banner_${index}`}
                  href={item.link}
                  onClick={() => analyticsLinkTrack(item.link, item.altText)}
                >
                  <BannerImage src={item.imageUrl} alt={item.altText} />
                </Link>
              ) : (
                <BannerImage
                  role="presentation"
                  tabIndex={imageFocus(item.imageUrl)}
                  aria-hidden={imageFocus(item.imageUrl) === "-1"}
                  src={item.imageUrl}
                  alt={item.altText}
                />
              )
            )}
          </AlignCenter>
        )}
      </Column>
    </Row>
  );
};

export default Banner;
