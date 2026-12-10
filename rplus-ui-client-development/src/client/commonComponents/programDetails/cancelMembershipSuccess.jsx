import React, { useEffect, useCallback } from 'react';
import PropTypes from 'prop-types';
import { useSelector, useDispatch } from 'react-redux';
import { Row, Container, Column } from 'staples-ui/dist/components/Grid/Grid';
import { Button } from 'staples-ui/dist/components/Button/Button';
import { Modal } from 'staples-ui/dist/components/Modal/Modal';
import { Link } from 'staples-ui/dist/components/Link/Link';
import styles from './cancelMembershipSuccess.scss';
import {
    getCnclMshipSuccessModal,
    getCancelMembershipSuccess,
    getConstants
} from '../../plusBenefits/redux/selectors/site';
import { toggleCnclMbrshpscss } from '../../plusBenefits/redux/actions';

const CancelMembershipSuccess = () => {
    const dispatch = useDispatch();

    const cnclMbrshpScssModal = useSelector(state => getCnclMshipSuccessModal(state.plusBenefitsState));
    const cnclMmbrshpRes = useSelector(state => getCancelMembershipSuccess(state.plusBenefitsState));
    const staticConstants = useSelector(state => getConstants(state.plusBenefitsState));

    // Close the modal
    const closeModal = useCallback(() => {
        dispatch(toggleCnclMbrshpscss(false));
    }, [dispatch]);

    // Open modal if the membership is canceled
    useEffect(() => {
        if (cnclMmbrshpRes?.membership?.status === "NOT_A_MEMBER") {
            dispatch(toggleCnclMbrshpscss(true));
        }
    }, [cnclMmbrshpRes, dispatch]);

    if (!staticConstants || !staticConstants.cancelMembershipSuccess) {
        console.error('Static constants or cancel membership success message is undefined.');
        return null;
    }

    const { confirmationMes, reactivationMes, reactivationMesNo, fullStop, close } = staticConstants.cancelMembershipSuccess;

    return (
        <div className={styles.cnclMbrshpSuccess}>
            <Modal showModal={cnclMbrshpScssModal} onModalClosed={closeModal} hasCloseButton={true}>
                <Modal.Header>
                    <div />
                </Modal.Header>
                <Container>
                    <Row>
                        <Column spanXS={12} spanSM={12} spanMd={12} spanLG={12}>
                            <div className={styles.title}>Your Staples&reg; Plus membership has been cancelled.</div>
                            <div className={styles.confirmation_mes}>{confirmationMes}</div>
                            <div className={styles.reactivation_mes}>
                                <span dangerouslySetInnerHTML={{ __html: reactivationMes }}></span>
                                <span className={styles.helpline}>{reactivationMesNo}</span>
                                <span className={styles.helplineMob}>
                                    <Link
                                        ariaLabel={reactivationMesNo}
                                        role="button"
                                        href={`tel:${reactivationMesNo}`}
                                        color="black">
                                        {reactivationMesNo}
                                    </Link>
                                </span>
                                {fullStop}
                            </div>
                            <div className={styles.btn_close}>
                                <Button id="cancelMemSuccess" type="primary" onClickHandler={closeModal}>
                                    {close}
                                </Button>
                            </div>
                        </Column>
                    </Row>
                </Container>
            </Modal>
        </div>
    );
};

CancelMembershipSuccess.propTypes = {
    cnclMmbrshpRes: PropTypes.object,
    cnclMbrshpScssModal: PropTypes.bool,
    staticConstants: PropTypes.object,
    toggleCnclMbrshpscss: PropTypes.func
};

CancelMembershipSuccess.defaultProps = {
    cnclMmbrshpRes: {},
    cnclMbrshpScssModal: false,
    staticConstants: {},
    toggleCnclMbrshpscss: () => {}
};

export default CancelMembershipSuccess;
