import React from 'react';
import PropTypes from 'prop-types';
import { Table } from 'staples-ui/dist/components/Table/Table';
import map from 'lodash/map';
import BenefitsColorMap from '../utils/benefitsColorMap';
import styled from 'styled-components';
import { colors } from 'staples-ui/dist/styles/colors';
import { mixinBreakpoint } from 'staples-ui/dist/styles/spacing';
import { typography } from 'staples-ui/dist/styles/fonts';

const BenefitsTable = ({ savingsInfo }) => {
    const getRow = (category, benefitsColorMap) => {
        const allCategories = [];

        if (category.savingsBreakdown) {
            category.savingsBreakdown.forEach((item, index) => {
                allCategories.push([
                    <Description key={`desc-${index}`}>
                        <ColorSec bgColor={benefitsColorMap.sectorColors[index]} />
                        {item.description}
                    </Description>,
                    parseFloat(item.amount.replace(',', '')).toLocaleString('en'),
                    `${item.percentage}%`
                ]);
            });
        }

        if (category.totalSavings !== null && category.totalSavings !== undefined) {
            allCategories.push([
                <TotalSavingsDescription key="total-desc">
                    <ColorSec />
                    <span>{category.totalSavings.description}</span>
                </TotalSavingsDescription>,
                <TotalSavings key="total-amount">
                    {parseFloat(category.totalSavings.amount).toLocaleString('en')}
                </TotalSavings>,
                <TotalSavings key="total-percentage">
                    {category.totalSavings.percentage}%
                </TotalSavings>
            ]);
        }

        return allCategories;
    };

    const renderTable = (category, index) => {
        const benefitsColorMap = new BenefitsColorMap();

        if (category.savingsBreakdown) {
            map(category.savingsBreakdown, (item) => {
                benefitsColorMap.addColor(item.id);
            });
        }

        const categories = getRow(category, benefitsColorMap);

        if (category.type === 'CATEGORY' && category.savingsBreakdown) {
            return (
                <Table
                    key={`table-${index}`}
                    data={{
                        headings: ['Category', 'Amount saved', 'Percentage'].map((title) => ({ title })),
                        rows: categories
                    }}
                    height="auto"
                />
            );
        }

        return null;
    };

    return (
        <Layout>
            {savingsInfo &&
                savingsInfo.length > 0 &&
                savingsInfo.map((category, index) => renderTable(category, index))}
        </Layout>
    );
};

BenefitsTable.defaultProps = {
    savingsInfo: []
};

BenefitsTable.propTypes = {
    savingsInfo: PropTypes.array
};

export default BenefitsTable;

const Layout = styled.div`
    width: 100%;

    td, th {
        text-align: center;
        font-size: 16px;

        ${mixinBreakpoint('sm', `
            font-size: 11px;
        `)}
    }
`;

const Description = styled.div`
    display: flex;
    align-items: center;
`;

const TotalSavingsDescription = styled(Description)`
    font-family: ${typography.type.motiva_bold};
`;

const TotalSavings = styled.div`
    font-family: ${typography.type.motiva_bold};
`;

const ColorSec = styled.div`
    width: 18px;
    height: 18px;
    background-color: ${({ bgColor }) => bgColor || colors.transparent};
    border-radius: 3px;
    margin-right: 12px;
`;
