import constants from '../../plusBenefits/constants/static';

export const canclMemshipValidateForm = (formValues) => {

    const errors = {};
    if (!formValues.reason) {
        errors.reasonHiddenField = constants.plusBenefits.en_US.cancelMembership.noSelectError;
    }
    return errors;
};
