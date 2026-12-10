import React from 'react';

const OffersContext = React.createContext();

export const useOffersContext = () => {
    const context = React.useContext(OffersContext);
    if (!context) {
        console.error('useOffersContext must be used within an OffersProvider');
        return {};
    }
    return context;
};

// eslint-disable-next-line react/prop-types
export const OffersProvider = ({ children, value }) => (
    <OffersContext.Provider value={value}>
        {children}
    </OffersContext.Provider>
);
