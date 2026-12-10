import React, { useState , useCallback,} from 'react';
import { Button } from 'staples-ui';
import TermsConditionsPopup from '@euf/ele-loyalty/lib/components/slp-terms-conditions-popup/slp-terms-conditions-popup';

export default {
    title: 'SLP/Terms and Conditions Popup',
    component: TermsConditionsPopup,
    parameters: {
        layout: 'fullscreen',
    },
};

const Template = () => {
    const [show, setShow] = useState(false);
    const open = useCallback(() => setShow(true), []);
    const close = useCallback(() => setShow(false), []);
    return (

        <React.Fragment>
           
            <Button onClickHandler={open}>Terms Conditions Popup - Remove router logic in code</Button>
            {<TermsConditionsPopup apiProxy="rewards" isTCAccepted={show} showModal={show}  onCloseSuccess={close}/>}
        </React.Fragment>

    );
};

export const TCModalPopup = Template.bind({});
TCModalPopup.args = {
};

