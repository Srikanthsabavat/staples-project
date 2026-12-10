import React from 'react';
import NextHead from '@ecuf/common/src/components/head';
import reduxModule from '../redux/nextjs-modules';
import HomeContent from './Home';
import fetchInitialData from '@ecuf/common/src/utils/fetch-initial-data';
import RplusHead from '../../../commonComponents/head/head';
import { ErrorPage } from 'staples-ui/dist/components/ErrorPage/ErrorPage';
import { useSelector } from 'react-redux';
import { initialDataStateSelector } from '../../../common/redux/selectors';
import {
    fetchInitialDataSuccess,
    fetchInitialDataSuccessSBA,
    fetchInitialDataFailure
} from '../../../common/redux/actions';
import batch from '@ecuf/common/src/redux/batch';
import NewRelic from '@ecuf/common/src/components/new-relic-nextjs';

const Home = () => {

    const initDataSuccess = useSelector(initialDataStateSelector);

    return (
        <>
            <RplusHead pageName="qsr" />
            <NewRelic pageName="mmxQuarterlyMembershipStatement" />
            {initDataSuccess ? (
                <React.Fragment>
                    <NextHead>
                        <script src="/sbd/electrode-common/common/membership/jspdf.debug.js" integrity="sha384-NaWTHo/8YCBYJ59830LTz/P4aQZK1sS0SneOgAvhsIl3zBu8r9RevNg5lHCHAuQ/" crossOrigin="anonymous" />,
                        <script src="/sbd/electrode-common/common/membership/polyfill.min.js" />
                    </NextHead>
                    <HomeContent />
                </React.Fragment>
            )
                : <ErrorPage statusCode={500} errorPageMessages={{
                    mainText: 'Whoops!',
                    subMainText: 'Something is broken.',
                    errorMessage: 'We\'re unable to display the page you\'re looking for. Try ',
                    buttonAndLinkText: 'refreshing the page',
                    continueText: 'or continue',
                    exploringText: 'exploring the site',
                }} />}
        </>
    );
};

Home.reduxModules = reduxModule;

Home.getInitialProps = async (context) => {
    await fetchInitialData(context, `/rplus/common/api/client${context.asPath}`, (err, data) => {
        if (err) {
            context.store.dispatch(fetchInitialDataFailure());
            return;
        }
        batch(() => {
            context.store.dispatch(fetchInitialDataSuccess());
            context.store.dispatch(fetchInitialDataSuccessSBA(data));
        });
    });
};

export default Home;
