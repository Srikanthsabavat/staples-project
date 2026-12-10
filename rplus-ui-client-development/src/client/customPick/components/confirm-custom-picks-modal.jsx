import React, { useContext, useRef } from 'react';
import PropTypes from 'prop-types';
import { Button } from 'staples-ui/dist/components/Button/Button';
import { Modal } from 'staples-ui/dist/components/Modal/Modal';
import styles from './selected-custom-picks.scss';
import * as customPickConstants from '../config/constants';
import CustomPickContext from '../custom-pick-context';

const ConfirmCustomPicksModal = ({ onClose, showModal }) => {
    const modalContent = customPickConstants.CONFIRM_CUSTOMPICKS_MODAL;
    const { savePickChanges } = useContext(CustomPickContext);
    const modalRef = useRef();

    const closeModal = () => {
        modalRef.current?.close?.();
        onClose?.();
    };

    return (
        <div className={styles.confirm_cuspcks_modal}>
            <Modal
                ref={modalRef}
                showModal={showModal}
                onClose={onClose}
                hasCloseButton>
                <Modal.Header><h1>{modalContent.title}</h1></Modal.Header>
                <Modal.Body>
                    <div className={styles.confirm_container}>
                        <div className={styles.confirmation_mes}>{modalContent.content}</div>
                        <div className={[styles.btn_submit].join(' ')}>
                            <span className={styles.margin_right}>
                                <Button variant={'secondary'} onClickHandler={closeModal}>{modalContent.cancelBtnText}</Button>
                            </span>
                            <Button onClickHandler={() => { savePickChanges(); closeModal(); }}>{modalContent.submitBtnText}</Button>
                        </div>
                    </div>
                </Modal.Body>
            </Modal>
        </div>
    );
};

export default ConfirmCustomPicksModal;

ConfirmCustomPicksModal.propTypes = {
    onClose: PropTypes.func,
    showModal: PropTypes.bool,
};
