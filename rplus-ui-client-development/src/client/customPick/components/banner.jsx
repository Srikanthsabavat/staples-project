import React, { useContext, useMemo } from 'react';
import styles from './banner.scss';
import * as bannerConstants from './constants';
import { Breadcrumbs } from 'staples-ui/dist/components/Breadcrumbs/Breadcrumbs';
import * as customPickConstants from '../config/constants';
import { Column, Container, Row } from 'staples-ui/dist/components/Grid/Grid';
import { Link } from 'staples-ui/dist/components/Link/Link';
import { NotificationBubble } from 'staples-ui/dist/components/NotificationBubble/NotificationBubble';
import CustomPickContext from '../custom-pick-context';

const Banner = () => {
    const { customPicks, memberError, saveStatus, clearSaveStatus } = useContext(CustomPickContext);

    const content = useMemo(() => {
        const { slot1, slot2, slot3, slot4, slot5 } = (customPicks ?? {});
        const slots = [slot1, slot2, slot3, slot4, slot5];
        const status = slots.every((slot) => !slot?.skuNo) ? 'NEW'
            : slots.every((slot) => slot?.skuNo && !slot?.isEditable) ? 'CONGRATS'
                : 'UPDATE';

        return bannerConstants[`LABEL_${status}`] ?? {};
    }, [customPicks]);

    const loadMemberErrorMessage = () => memberError && (
        <Container>
            <Row>
                <Column spanXS={0} spanSM={0} spanMD={1} spanLG={1} />

                <Column spanXS={12} spanSM={12} spanMD={10} spanLG={10}>
                    <NotificationBubble
                        variant="warning"
                        textSize={'md'}>
                        {customPickConstants.MEMBER_ERROR_MODAL.header[memberError]}
                        <Link href={'/easy'}
                            size={'lg'}>{customPickConstants.MEMBER_ERROR_MODAL.link[memberError]}</Link>
                    </NotificationBubble>
                </Column>

                <Column spanXS={0} spanSM={0} spanMD={1} spanLG={1} />
            </Row>
        </Container>

    );

    const loadSelectionCompletedMessage = () => {
        if (saveStatus) {
            const alertType = saveStatus.success ? 'success' : 'failure';
            const message = saveStatus.success
                ? customPickConstants.SELECTION_COMPLETED.success
                : customPickConstants.SELECTION_COMPLETED.failure;

            return (
                <div className={styles.selectionCompletedBanner}>
                    <NotificationBubble
                        variant={alertType}
                        onClose={clearSaveStatus}
                        showCloseBtn
                        textSize={'md'}
                        maxWidth>
                        {message}
                    </NotificationBubble>
                </div>
            );
        }
    };

    return (
        <Container>
            <div className={styles.banner_layout}>
                <Breadcrumbs routes={customPickConstants.BREADCRUMBS_LIST} />

                {loadMemberErrorMessage()}

                {loadSelectionCompletedMessage()}

                <div className={[styles.banner_grid_container, styles.banner_bg].join(' ')}>
                    {content.title !== undefined &&
                        <Row>
                            <h2 className={styles.font_title}>
                                {content.title}
                            </h2>
                        </Row>}

                    <Row>
                        <Column spanLG={content.list !== undefined ? 3 : 12}
                            spanMD={content.list !== undefined ? 3 : 12}
                            spanSM={12}
                            spanXS={12}
                            applyPadding={false}>
                            <h5>
                                {content.columHeader}
                                {content.description !== undefined
                                    && <span>
                                        {content.description}
                                    </span>}
                            </h5>
                        </Column>

                        {content.list !== undefined
                            && content.list.map((obj, index) => (
                                <Column
                                    key={index}
                                    span={3} spanLG={content.list !== undefined ? 3 : 12}
                                    spanMD={content.list !== undefined ? 3 : 12}
                                    spanSM={12}
                                    spanXS={12}
                                    applyPadding={false}
                                >
                                    <div className={styles.step}>
                                        <span className={styles.num}>{bannerConstants.STEPS[index]}</span>
                                        <div className={styles.desc}>
                                            <p className={styles.head}>{obj.header}</p>
                                            <p>{obj.description}</p>
                                        </div>
                                    </div>
                                </Column>
                            ))}
                    </Row>
                    <div className={styles.grey_arrow_down} />
                </div>
            </div>
        </Container>
    );
};

export default Banner;
