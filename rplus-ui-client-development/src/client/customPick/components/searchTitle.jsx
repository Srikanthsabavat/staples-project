import React from 'react';
import styles from './search.scss';
import { SEARCH_TITLE } from '../config/constants';
import PropTypes from 'prop-types';

const SearchTitle = ({ superCategory }) => (
    <section className={styles.search_title_recommend}>
        { SEARCH_TITLE[superCategory] ?? SEARCH_TITLE.default }
    </section>
);

SearchTitle.propTypes = {
    superCategory: PropTypes.string,
};

export default SearchTitle;
