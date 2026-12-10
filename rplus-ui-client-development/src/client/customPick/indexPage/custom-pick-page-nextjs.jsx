import React from 'react';
import CustomPickPageContent from './custom-pick-page';
import styles from './custom-pick-page.scss';
import HeaderProps from '@ecuf/common/src/components/header-props';
import reduxModule from '../redux/nextjs-modules';
import fetchInitialData from '@ecuf/common/src/utils/fetch-initial-data';
import RplusHead from '../../commonComponents/head/head';
import { ErrorPage } from 'staples-ui/dist/components/ErrorPage/ErrorPage';
import { useSelector } from 'react-redux';
import { initialDataLoaded, initialDataFailed } from '../redux/actions';
import NewRelic from '@ecuf/common/src/components/new-relic-nextjs';

const CustomPickPage = () => {

    const initDataSuccess = useSelector((state) => state.customPickState?.initialDataLoaded);

    return (
        <div className={styles.customPick_layout}>
            <RplusHead pageName="customPick" />
            <NewRelic pageName="mmxCustomPick" />
            <HeaderProps disableSticky={true} />
            {initDataSuccess ? <CustomPickPageContent /> : <ErrorPage statusCode={500} errorPageMessages={{
                mainText: 'Whoops!',
                subMainText: 'Something is broken.',
                errorMessage: 'We\'re unable to display the page you\'re looking for. Try ',
                buttonAndLinkText: 'refreshing the page',
                continueText: 'or continue',
                exploringText: 'exploring the site',
            }} />}
        </div>
    );
};

CustomPickPage.reduxModules = reduxModule;

CustomPickPage.getInitialProps = async (context) => {
    await fetchInitialData(context, `/rplus/common/api/client${context.asPath}`, (err, data) => {
        if (err) {
            context.store.dispatch(initialDataFailed());
            return;
        }

        context.store.dispatch(initialDataLoaded(data));
    });
};

export default CustomPickPage;