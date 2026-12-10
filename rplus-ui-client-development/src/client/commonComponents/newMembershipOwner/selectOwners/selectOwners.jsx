import React, { useEffect, useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import PropTypes from 'prop-types';
import { SubSearch } from 'staples-ui/dist/components/SubSearch/SubSearch';
import { Icon } from 'staples-ui/dist/components/Icon/Icon';
import isEmpty from 'lodash/isEmpty';
import styles from '../scss/newMembership.scss';
import * as newMembershipConstants from '../config/constants';
import { fetchNewMembershipUsers } from '../../../sba/sbaBenefits/redux/actions';
import SelectList from '../selectList/selectList';
import CustomSpinner from '@euf/ele-loyalty/src/components/spinner/spinner';

const SelectOwners = () => {
    const dispatch = useDispatch();

    const ownerListObj = {
        userType: newMembershipConstants.REQ_OBJ_USER_TYPE,
        approver: newMembershipConstants.BLANK_EMPTY_STRING,
        userId: newMembershipConstants.BLANK_EMPTY_STRING,
        lastName: newMembershipConstants.BLANK_EMPTY_STRING
    };

    const ownerListParams = {
        locale: newMembershipConstants.DEFAULT_LOCALE_US,
        page: newMembershipConstants.DEFAULT_PAGE_NUM,
        size: newMembershipConstants.DEFAULT_PAGE_SIZE
    };

    const [userListResult, setUserListResult] = useState([]);
    const [errorMessage, setErrorMessage] = useState(newMembershipConstants.BLANK_EMPTY_STRING);
    const [paginationTotalPages, setPaginationTotalPages] = useState(0);
    const [totalRecords, setTotalRecords] = useState(0);
    const [isSpinner, setIsSpinner] = useState(true);
    const [currentPage, setCurrentPage] = useState(0);
    const [currentSubsearchText, setCurrentSubsearchText] = useState('');
    const ownerDetails = useSelector((state) => state.sbaBenefits.ownerDetails);
    const toggleMembershipDrawerState = useSelector((state) => state.sharedState.toggleMembershipDrawer);

    useEffect(() => {
        loadNewMembershipOwnersList(ownerListObj, ownerListParams);
    }, []);

    const loadNewMembershipOwnersList = async (reqObj , reqParams) => {
        try {
            const ownersList = await fetchNewMembershipUsers(dispatch, reqObj, reqParams);
            if (ownersList) {
                setIsSpinner(false);
                setUserListResult(getMembershipUsersList(ownersList));
            }
            else {
                throw new Error('Unable to get OwnersList (returned null)');
            }
        } catch (err) {
            console.error('Unable to get owners list', err);
            setIsSpinner(false);
        }
    };

    const getMembershipUsersList = (ownersList) => {
        const customUsersList = [];
        if (ownersList && !isEmpty(ownersList)) {
            ownersList.content.forEach((userDetails) => {
                customUsersList.push({
                    title: `${userDetails.contact.lastName}, ${userDetails.contact.firstName}`,
                    ownerInfo: userDetails
                });
            });

            setPaginationTotalPages(ownersList.totalPages);
            setTotalRecords(ownersList.totalElements);
        }

        if (customUsersList.length === 0) {
            setIsSpinner(false);
            setErrorMessage(newMembershipConstants.NO_ACTIVE_USERS_FOUND);
        }

        return customUsersList;
    };

    const onSearch = async(text) => {
        const searchText = !isEmpty(text) ? text.toLowerCase() : newMembershipConstants.BLANK_EMPTY_STRING;
        setIsSpinner(true);

        const searchReqObj = {
            ...ownerListObj,
            lastName: searchText
        }

        const searchReqParams = {
            ...ownerListParams,
            page: newMembershipConstants.DEFAULT_PAGE_NUM,
            size: newMembershipConstants.DEFAULT_PAGE_SIZE
        };

        await loadNewMembershipOwnersList(searchReqObj, searchReqParams);
    };

    const onPageClick = async(pageNumber) => {
        setIsSpinner(true);
        const onPageClickParams = {
            ...ownerListParams,
            page: pageNumber - 1
        }
        setCurrentPage(pageNumber);
        await loadNewMembershipOwnersList(ownerListObj, onPageClickParams);
    };

    const loadMessageActionRequired = (ownerDetails) => {
        if (!isEmpty(ownerDetails) && !isEmpty(ownerDetails.firstName) && !ownerDetails.isOwnerActive) {
            return (
                <div className={styles.messageActionRequired}>
                    {newMembershipConstants.OWNER_INACTIVE}
                </div>
            );
        }
        if (toggleMembershipDrawerState?.isTriggerFromShipToLink) {
            return (
                <div className={styles.messageActionRequired}>
                    {newMembershipConstants.ACTION_REQUIRED_SHIPTO}
                </div>
            );
        }
        return null;
    };

    return (
        <div id="selectOwners" className={styles.newMembershipLayout}>
            <div className={styles.subTitle}>
                <div className={styles.header}>{newMembershipConstants.CURRENT_OWNER}</div>
                <div className={styles.headerValue}>
                    {ownerDetails?.firstName} {ownerDetails?.lastName}
                </div>
                {loadMessageActionRequired(ownerDetails)}
            </div>

            <div className={styles.border} />
            <div className={styles.titleDescription}>
                {newMembershipConstants.SELECT_NEW_OWNER_DESCRIPTION}
            </div>

            <div className={styles.inputField}>
                <SubSearch
                    placeHolder="Search users by lastname"
                    handleChange={(event, item) => setCurrentSubsearchText(item)}
                    onSearch={() => onSearch(currentSubsearchText)}
                    id="search_owner"
                    onClearInput={() => onSearch(newMembershipConstants.BLANK_EMPTY_STRING)}
                />
            </div>

            <CustomSpinner show={isSpinner} overlay />
            {!isSpinner && !isEmpty(userListResult) && (
                <SelectList
                    customLists={userListResult}
                    onPageClick={onPageClick}
                    totalRecords={totalRecords}
                    totalPaginationPages={paginationTotalPages}
                    currentPage={currentPage}
                />
            )}

            {!isSpinner && isEmpty(userListResult) && (
                <div className={styles.messageBlock}>
                    <span aria-hidden="true">
                        <Icon name="warning-triangle" size={18} color="dark_red" />
                    </span>
                    <label>{errorMessage}</label>
                </div>
            )}
        </div>
    );
};

SelectOwners.propTypes = {
    ownerDetails: PropTypes.object.isRequired,
};

export default SelectOwners;
