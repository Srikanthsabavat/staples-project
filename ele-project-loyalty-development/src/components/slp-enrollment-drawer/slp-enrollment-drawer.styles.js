import styled from 'styled-components';

export const FormRow = styled.div`
    display: flex;
    padding: 12px 0 24px 0;

    > :nth-child(even) {
        margin-left: 12px;
    }
`;

export const FieldWrapper = styled.div`
    width: 100%;        
    /* display: flex;
    flex-direction: column; */
`;
