import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Button } from 'staples-ui/dist/components/Button/Button';
import { Pagination } from "staples-ui/dist/components/Pagination/Pagination"
import styles from '../scss/newMembership.scss';
import * as newMembershipConstants from '../config/constants';
import { toggleDrawer } from '../../redux/actions';

const SelectList = (props) => {
    const dispatch = useDispatch();

    const toggleMembershipDrawer = useSelector((state) => state.sharedState.toggleMembershipDrawer);

    const pressKeySelect = (selectedObj, e) => {
        if (e.key === 'Enter' || e.key === ' ') {
            onSelect(selectedObj)
        }
    }

    const onSelect = (selectedObj) => {
        if (!!toggleMembershipDrawer && toggleMembershipDrawer.showSelectOwner) {
            dispatch(toggleDrawer({
                ...toggleDrawer,
                showSelectOwner: false,
                showShipTo: true,
                showConfirm: false,
                ownerInfo: selectedObj.ownerInfo
            }));
            return;
        }

        if (!!toggleMembershipDrawer && toggleMembershipDrawer.showShipTo) {
            dispatch(toggleDrawer({
                ...toggleDrawer,
                showSelectOwner: false,
                showShipTo: false,
                showConfirm: true,
                ownerInfo: selectedObj.ownerInfo,
                shipToInfo: selectedObj.shipToInfo
            }));
            return;
        }
    }

    return (
        <div className={styles.selectList}>
            <ul>
                {props.customLists.map((customList, index) => (
                    <li key={index}
                        tabIndex="0"
                        role='presentation'
                        aria-label={`select ${customList.title} button`}
                        className={styles.focusColor}
                        onKeyUp={(e) => pressKeySelect(customList, e)}
                        onClick={onSelect.bind(this, customList)}>
                        <span className={styles.title}
                            aria-hidden='true'>
                            {((customList.title).length > 33) ?
                                (((customList.title).substring(0, 30)) + '...') :
                                customList.title}
                            {!!customList.state && <p>{`(${customList.state})`}</p>}

                        </span>
                        {!!customList.description ? <span className={styles.description}>{customList.description}</span> : ""}
                        <span aria-hidden='true' className={styles.selectButton}>
                            <Button variant='primary'
                                size='sm'
                                onClickHandler={onSelect.bind(this, customList)}>{newMembershipConstants.BUTTON_TEXT_SELECT}</Button>
                        </span>
                    </li>
                ))}
            </ul>
            {props.customLists.length > 0
                && <div className={styles.paginationBlock}>
                    {props.totalPaginationPages > 1
                        && <Pagination totalItems={props.totalRecords}
                            showViewAll={false}
                            showLabel={false}
                            itemsPerPage={7}
                            onPageSelect={props.onPageClick}
                            startIndex={props.currentPage || 1}
                            size="sm"
                            customCSS={{ fontWeight: 'normal' }} />}

                    <p>{props.totalRecords} result(s)</p>
                </div>}
        </div>
    )
}

export default SelectList;