export const TYPE_CONSUMER = 'consumer';
export const TYPE_TEACHER = 'teacher';
export const TYPE_BUSINESS = 'business';

export const HEADER = 'I primarily shop for';

export const OPTIONS = [
    {
        labelId: TYPE_CONSUMER,
        label: 'Myself',
        description: 'I work for myself, an employer or help support a household'
    },
    {
        labelId: TYPE_BUSINESS,
        label: 'Business',
        description: 'I own or help run a small business, community resource or organization'
    },
    {
        labelId: TYPE_TEACHER,
        label: 'School',
        description: 'I work at a school, university, learning or enrichment facility'
    }
];

export const companyInfoRequired = (accountType) => [TYPE_BUSINESS, TYPE_TEACHER].includes(accountType);
