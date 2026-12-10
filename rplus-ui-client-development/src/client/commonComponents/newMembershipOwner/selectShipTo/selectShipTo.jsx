import React, { useEffect, useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import PropTypes from 'prop-types';
import { Icon } from 'staples-ui';
import { SubSearch } from 'staples-ui/dist/components/SubSearch/SubSearch';
import { Row, Column } from 'staples-ui/dist/components/Grid/Grid';
import isEmpty from 'lodash/isEmpty';
import styles from '../scss/newMembership.scss';
import * as newMembershipConstants from '../config/constants';
import { fetchUserShipToInfo, fetchNewMembershipUsers } from '../../../sba/sbaBenefits/redux/actions';
import SelectList from '../selectList/selectList';
import ShipToLocation from '../shipToLocation/shipToLocation';
import CustomSpinner from '@euf/ele-loyalty/src/components/spinner/spinner';

const SelectShipTo = ({
    ownerDetails,
}) => {
    const dispatch = useDispatch();
    const toggleMembershipDrawer = useSelector((state) => state.sharedState?.toggleMembershipDrawer);
    const [isSpinner, setIsSpinner] = useState(true);
    const [shipToListResult, setShipToListResult] = useState([]);
    const [ownerList, setOwnerList] = useState({});
    const [shipToReqParams, setShipToReqParams] = useState({
        sort: newMembershipConstants.PARAM_SORT_TO,
        mode: newMembershipConstants.PARAM_MODE,
        page: newMembershipConstants.DEFAULT_PAGE_NUM,
        size: newMembershipConstants.DEFAULT_PAGE_SIZE,
    });
    const [shipToState, setShipToState] = useState({
        errorMessage: newMembershipConstants.BLANK_EMPTY_STRING,
        paginationTotalPages: 0,
        totalRecords: 0,
        currentShipToAddress: {},
        sortBy: 'shipToId',
        currentPage: 0,
        currentSubsearchText: '',
    });

    useEffect(() => {
        if (!isEmpty(ownerList)) {
            loadShipToListPerUser();
        } else {
            getCurrentOwnerUserId();
        }
    }, [shipToReqParams]);

    const loadShipToListPerUser = async (ownerInfo) => {
        const ownerID = getEncryptedUserId(ownerInfo);
        if ( ownerID !== null) {
            const shipTo = await fetchUserShipToInfo(dispatch, ownerID, shipToReqParams);
            if (shipTo) {
                setIsSpinner(false);
                setShipToListResult(getShipToInformation(shipTo, ownerInfo));
            } else {
                loadDefaultError();
            }
        }
        setIsSpinner(false);
    };

    const getCurrentOwnerUserId = async () => {
        if (!isEmpty(ownerDetails?.userName) || getEncryptedUserId() !== null) {
            const newMembershipReqObj = {
                userType: newMembershipConstants.REQ_OBJ_USER_TYPE,
                approver: newMembershipConstants.BLANK_EMPTY_STRING,
                userId: newMembershipConstants.BLANK_EMPTY_STRING,
                lastName: newMembershipConstants.BLANK_EMPTY_STRING,
                username: ownerDetails?.userName,
            };
            const newMembershipReqParams = {
                locale: newMembershipConstants.DEFAULT_LOCALE_US,
                page: newMembershipConstants.DEFAULT_PAGE_NUM,
                size: newMembershipConstants.DEFAULT_PAGE_SIZE,
            };

            const ownerInfo = await fetchNewMembershipUsers(dispatch, newMembershipReqObj, newMembershipReqParams);
            console.log('ownerInfo', ownerInfo)
            if (ownerInfo) {
                setOwnerList(ownerInfo);
                await loadShipToListPerUser(ownerInfo);
            }
            else {
                loadDefaultError();
            }

        } else {
            loadDefaultError();
        }
    };

    const getEncryptedUserId = (ownerInfo) => {
        if (!isEmpty(toggleMembershipDrawer.ownerInfo)) {
            return toggleMembershipDrawer.ownerInfo.id;
        }
        if (!isEmpty(ownerList) && !isEmpty(ownerList.content[0])) {
            return ownerList.content[0].id;
        }
        if (!isEmpty(ownerInfo) && !isEmpty(ownerInfo.content[0])) {
            return ownerInfo.content[0].id;
        }

        loadDefaultError();
        return null;
    };

    const loadDefaultError = () => {
        setIsSpinner(false);
        setShipToState((prevState) => ({
            ...prevState,
            errorMessage: newMembershipConstants.NO_SHIP_TO_FOUND,
        }));
    };

    const getShipToInformation = (shipToList, ownerData) => {
        const customShipTo = [];
        if (shipToList && !isEmpty(shipToList)) {
            shipToList.content.map((objShipTo) => {
                customShipTo.push({
                    title: objShipTo.shipToId,
                    state: `${objShipTo.shipToAddress.city} ${objShipTo.shipToAddress.state}`,
                    shipToInfo: objShipTo,
                    ownerInfo: !isEmpty(toggleMembershipDrawer.ownerInfo)
                        ? toggleMembershipDrawer.ownerInfo
                        : ownerData?.content[0],
                });
            });

            setShipToState((prevState) => ({
                ...prevState,
                paginationTotalPages: shipToList.totalPages,
                totalRecords: shipToList.totalElements,
            }));
        }

        if (customShipTo.length === 0) {
            loadDefaultError();
        }

        return customShipTo;
    };

    const onSearch = (text) => {
        const searchText = !isEmpty(text) ? text.toLowerCase() : newMembershipConstants.BLANK_EMPTY_STRING;
        setIsSpinner(true);
        setShipToReqParams({
            ...shipToReqParams,
            page: newMembershipConstants.DEFAULT_PAGE_NUM,
            size: newMembershipConstants.DEFAULT_PAGE_SIZE,
            sort: `${shipToState.sortBy},${newMembershipConstants.PARAM_ASC}`,
            searchParam: searchText,
            searchType: shipToState.sortBy,
        })
    };

    const onPageClick = (pageNumber) => {
        setIsSpinner(true);
        setShipToReqParams({
            ...shipToReqParams,
            page: pageNumber - 1
        });
        setShipToState({
            ...shipToState,
            currentPage: pageNumber,
        })
    };

    const onSort = (event) => {
        setIsSpinner(true);
        setShipToReqParams({
            ...shipToReqParams,
            sort: `${event.target.value},${newMembershipConstants.PARAM_ASC}`,
        });
        setShipToState({
            ...shipToState,
            sortBy: event.target.value,
        })
    };

    const getPlaceholderValue = () =>
        `Search by ${shipToState.sortBy === 'shipToId' ? 'Location' : shipToState.sortBy === 'state' ? 'State' : 'City'
        }`;

    return (
        <div id="selectShipTo" className={`${styles.newMembershipLayout} ${styles.ship_To}`}>
            <ShipToLocation ownerDetails={ownerDetails} />

            <div className={styles.border} />
            <div className={styles.titleDescription}>{newMembershipConstants.SELECT_SHIP_TO_DESCRIPTION}</div>

            <Row applyMargin={false}>
                <Column spanXS={12} spanSM={6} spanMd={6} spanLG={6}>
                    <div className={styles.inputField}>
                        <SubSearch
                            placeHolder={getPlaceholderValue()}
                            handleChange={(event, item) =>
                                setShipToState((prevState) => ({
                                    ...prevState,
                                    currentSubsearchText: item,
                                }))
                            }
                            onSearch={() => onSearch(shipToState.currentSubsearchText)}
                            id="search_shipto"
                            onClearInput={() => onSearch(newMembershipConstants.BLANK_EMPTY_STRING)}
                        />
                    </div>
                </Column>

                <Column spanXS={12} spanSM={6} spanMd={6} spanLG={6}>
                    <div className={styles.sortByLocation}>
                        <label htmlFor="selectGroup">Sort by</label>
                        <select id="selectGroup" size={1} onChange={onSort}>
                            <option value="state">State</option>
                            <option value="city">City</option>
                            <option value="shipToId" selected="selected">
                                Ship To Location
                            </option>
                        </select>
                    </div>
                </Column>
            </Row>

            <CustomSpinner show={isSpinner} overlay />

            {shipToListResult &&
                !isEmpty(shipToListResult) &&
                !isSpinner && (
                    <SelectList
                        customLists={shipToListResult}
                        onPageClick={onPageClick}
                        totalRecords={shipToState.totalRecords}
                        totalPaginationPages={shipToState.paginationTotalPages}
                        currentPage={shipToState.currentPage}
                    />
                )}

            {shipToListResult &&
                isEmpty(shipToListResult) &&
                !isSpinner && (
                    <div className={styles.messageBlock}>
                        <span aria-hidden="true">
                            <Icon name="warning-triangle" size={18} color="dark_red" />
                        </span>
                        <label>{shipToState.errorMessage}</label>
                    </div>
                )}
        </div>
    );
};

SelectShipTo.propTypes = {
    ownerDetails: PropTypes.object.isRequired,
};

export default SelectShipTo;
