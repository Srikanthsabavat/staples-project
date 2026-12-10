import React, { useEffect, useState } from 'react';
import styles from './search.scss';
import * as customPickConstants from '../config/constants';
import PropTypes from 'prop-types';
import { Dropdown } from 'staples-ui/dist/components/Dropdown/Dropdown';
import { Container } from 'staples-ui/dist/components/Grid/Grid';
import { colors } from 'staples-ui/dist/styles/colors';

// eslint-disable-next-line react/prop-types
const SearchTab = ({ mode, selectedMode, ...rest }) => (
    <div className={`${styles.searchBarTab}${mode === selectedMode ? ` ${styles.selected}` : ''}`} {...rest} />
);

const SearchBar = ({ searchMode, setModeSuggested, setModeCategory, superCategory }) => {
    const [isSticky, setSticky] = useState(false);

    useEffect(() => {
        const stickyListener = () => setSticky(window.scrollY > 450);
        window.addEventListener('scroll', stickyListener);

        return () => window.removeEventListener('scroll', stickyListener);
    }, []);

    return (
        <div className={!isSticky ? styles.searchBarContainer : styles.isSticky_section}>
            <Container>
                <div className={styles.searchBar_inner}>
                    <SearchTab mode={customPickConstants.MODE_SUGGESTED} selectedMode={searchMode} onClick={setModeSuggested}>
                        {customPickConstants.SEARCH_BAR.SUGGESTED_FOR_YOU}
                    </SearchTab>
                    <SearchTab mode={customPickConstants.MODE_CATEGORIES} selectedMode={searchMode}>
                        <Dropdown
                            defaultValue={superCategory}
                            isDefaultLoad
                            onChange={(evt, option) => setModeCategory(option.value)}
                            options={customPickConstants.CATEGORY_OPTIONS}
                            placeholder={'Popular Categories'}
                            dropdownDirection={'down'}
                            customCSS={`background-color: ${colors.white};`}
                        />
                    </SearchTab>
                </div>
            </Container>
        </div>
    );
};

SearchBar.propTypes = {
    searchMode: PropTypes.string,
    superCategory: PropTypes.string,
    setModeSuggested: PropTypes.func,
    setModeCategory: PropTypes.func,
};

export default SearchBar;