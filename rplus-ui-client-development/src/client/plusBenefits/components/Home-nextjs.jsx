import React from 'react'
import reduxModule from '../redux/nextjs-modules';
import HomeSLPContent from './Home-slp';
import fetchInitialData from '@ecuf/common/src/utils/fetch-initial-data';
import RplusHead from '../../commonComponents/head/head';
import { ErrorPage } from 'staples-ui/dist/components/ErrorPage/ErrorPage';
import { useSelector } from 'react-redux';
import { initialDataStateSelector } from '../../common/redux/selectors';
import { 
  fetchInitialDataSuccess, 
  fetchInitialDataFailure 
} from '../../common/redux/actions';
import NewRelic from '@ecuf/common/src/components/new-relic-nextjs';

const Home = () => {
  
  const initDataSuccess = useSelector(initialDataStateSelector);

  return (
    <>
      <RplusHead pageName='plusBenefits' />
      <NewRelic pageName='mmxPlusBenefits' />
      {initDataSuccess ?  <HomeSLPContent/> : <ErrorPage statusCode={500} errorPageMessages={{
          mainText: 'Whoops!',
          subMainText: 'Something is broken.',
          errorMessage: 'We\'re unable to display the page you\'re looking for. Try ',
          buttonAndLinkText: 'refreshing the page',
          continueText: 'or continue',
          exploringText: 'exploring the site',
        }}/>}
    </>
  )
};

Home.reduxModules = reduxModule;

Home.getInitialProps = async (context) => {
  await fetchInitialData(context, `/rplus/common/api/client${context.asPath}`, (err) => {
    if(err){
      context.store.dispatch(fetchInitialDataFailure());
      return;
    }

    // There's no state property that we need to update with initial data
    // header/footer, intl, sitevariables are all handled by the fetchInitialData helper
    context.store.dispatch(fetchInitialDataSuccess());
  })
}

export default Home;