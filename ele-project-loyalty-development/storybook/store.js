
import { createStore } from 'redux';
const store = createStore((state = {}) => state, {
    headerState: {
        CISData: {
            custAttrbs: {
                USERCONTACT: {
                    firstName: 'George', lastName: 'Washington', email: 'gw@staples.com'
                }
            }
        }
    }
});

export default store;