import React from 'react';
import { Column, Row } from 'staples-ui/dist/components/Grid/Grid';
import { Accordion } from 'staples-ui/dist/components/Accordion/Accordion';
import styles from './faqs.scss';
import { FAQS } from '../config/constants';

const Faqs = () => (
    <>
        <div className={styles._contact_support_Info}>
            <h2>
                Need help selecting the best items for your business?
            </h2>
            <h5>
                Contact a Staples associate at 855-815-5390 between 8am - 5pm Mon-Fri and 9:30am - 8pm ET Sat/Sun.
            </h5>
        </div>

        <Row id={[styles.faqs_sec].join('')}>
            <Column spanXS={0} spanSM={0} spanMD={1} spanLG={1} />

            <Column spanXS={12} spanSM={12} spanMD={10} spanLG={10}>
                <p className={`${styles.heading}`}>{FAQS.title}</p>
                {FAQS.list.map((item, index) => (
                    <Accordion key={index} customCSS={'li::before { content: none; }'}>
                        <Accordion.Item eventKey={`${index}`}>
                            <Accordion.Header>{item.heading}</Accordion.Header>
                            <Accordion.Body>{item.description}</Accordion.Body>
                        </Accordion.Item>
                    </Accordion>))}
            </Column>

            <Column spanXS={0} spanSM={0} spanMD={1} spanLG={1} />
        </Row>
    </>
);

export default Faqs;
