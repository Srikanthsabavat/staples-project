import React from 'react';
import styles from './terms-and-conditions.scss';
import Link from '@ecuf/common/src/components/link';

const TITLE = `Terms and conditions`;
const DESCRIPTION = `Ink Recycling Rewards require a minimum $50 purchase of ink and/or
         toner at Staples within the prior 180 days. Limit of 20 cartridges per month. Ink Rewards
          not valid on postage and phone/gift cards. For full program details visit the `;
const TermsAndConditions = () => (
    <div className={styles.termsConditionsLayout}>

        <div className={styles.termsConditionsTitle}>
            {TITLE}
        </div>

        <span className={styles.termsConditions}>
            {DESCRIPTION}
            <span>
                <Link target="_blank"
                    href="https://www.staples.com/hc?id=38ccfecb-062d-4a47-b68c-b5e8605797a6">
                    Terms and Conditions</Link>.
            </span>
        </span>
    </div>
);

export default TermsAndConditions;
