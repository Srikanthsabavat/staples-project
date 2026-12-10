import React, { useState, useRef, useEffect, useCallback } from 'react';
import PropTypes from 'prop-types';
import { Breakpoint } from 'staples-ui/dist/components/Breakpoint/Breakpoint';
import { getBreakpoint } from 'staples-ui/dist/utility/helpers';
import map from 'lodash/map';
import isEmpty from 'lodash/isEmpty';
import get from 'lodash/get';
import Chart from 'chart.js';
import styles from './pieChartHub.scss';
import BenefitsColorMap from '../utils/benefitsColorMap';

let newchart;

const PieChartHub = ({ dashboardInfo, isLegendPartitionRequired, chartHeight, chartPadding }) => {
    const fullchartRef = useRef(null);
    const breakpoint = getBreakpoint();
    const isBPSmall = breakpoint === 'xs' || breakpoint === 'xxs'

    // Callback to update the breakpoint
    const updateBreakpoint = useCallback(() => {
        if (newchart && typeof newchart !== 'undefined') {
            newchart.destroy();
        }
        drawPieChart();
    }, []);

    // Draw Pie Chart function
    const drawPieChart = useCallback(() => {
        if (isEmpty(dashboardInfo)) {
            return;
        }

        const titles = [];
        const amounts = [];
        let totalAmount;
        let totalSpent;
        const customLegendsData = [];
        const benefitsColorMap = new BenefitsColorMap();
        const textAmountFontSize = '25px Motiva-Bold';
        const textSavedFontSize = '14px Motiva-Bold';
        const textSpentFontSize = '14px Motiva-Light';

        // Chart plugin for center text
        Chart.pluginService.register({
            beforeDraw: function (chart) {
                if (chart.config.options.elements.center) {
                    const ctx = chart.chart.ctx;
                    const centerConfig = chart.config.options.elements.center;
                    const txt = `${centerConfig.text.amount}`;
                    const color = centerConfig.color || '#444444';

                    ctx.font = textAmountFontSize;
                    ctx.textAlign = 'center';
                    ctx.textBaseline = 'middle';
                    let centerX = ((chart.chartArea.left + chart.chartArea.right) / 2);
                    let centerY = ((chart.chartArea.top + chart.chartArea.bottom) / 2.4);
                    ctx.fillStyle = color;

                    ctx.fillText(txt, centerX, centerY);

                    centerY = ((chart.chartArea.top + chart.chartArea.bottom) / 1.9);
                    ctx.font = textSavedFontSize;
                    ctx.fillText(centerConfig.text.saved, centerX, centerY);

                    centerY = ((chart.chartArea.top + chart.chartArea.bottom) / 1.6);
                    ctx.font = textSpentFontSize;
                    ctx.fillText(centerConfig.text.totalsSpent, centerX, centerY);

                    ctx.save();
                }
            }
        });

        // Extract savings and breakdown data
        map(dashboardInfo?.savings, (index1) => {
            if (index1.savingsBreakdown) {
                map(index1.savingsBreakdown, (index2) => {
                    amounts.push(parseInt(index2.amount.replace(',', ''), 10));
                    titles.push(`${index2.title}: $${parseFloat(index2.amount.replace(',', '')).toLocaleString('en')} (${index2.percentage}%)`);
                    customLegendsData.push(index2);
                    benefitsColorMap.addColor(index2.id);
                });
            }
        });

        (dashboardInfo?.savings || []).map((item) => {
            if (item.type === 'CATEGORY') {
                totalAmount = parseFloat(item.amount).toFixed(2).toLocaleString('en');
            }
        });

        (dashboardInfo?.spent || []).map((item) => {
            if (item.type === 'TOTALSPENT') {
                totalSpent = item.amount.toLocaleString('en');
            }
        });

        if (fullchartRef.current) {
            const fullDonutChart = fullchartRef.current.getContext('2d');
            if (newchart && typeof newchart !== 'undefined') {
                newchart.destroy();
            }

            newchart = new Chart(fullDonutChart, {
                type: 'doughnut',
                data: {
                    labels: titles,
                    customLegends: customLegendsData,
                    datasets: [
                        {
                            label: 'Dataset',
                            data: amounts,
                            backgroundColor: benefitsColorMap.sectorColors,
                            hoverBackgroundColor: benefitsColorMap.sectorColors,
                            hoverBorderColor: benefitsColorMap.sectorColors,
                            hoverBorderWidth: 2
                        }
                    ]
                },
                options: {
                    cutoutPercentage: 80,
                    responsive: true,
                    legendCallback: function (chart) {
                        const text = [];
                        text.push('<div class="chart-legend-heading">Membership savings breakdown</div><ul>');
                        const item = chart.data.datasets[0];
                        for (let i = 0; i < item.data.length; i++) {
                            const legends = chart.data.customLegends[i];
                            text.push(`<li>
                                <span class="chart-legend" style="background-color: ${item.backgroundColor[i]}"></span>
                                <span class="chart-legend-label-text">${legends.title}: <strong>$${parseFloat(legends.amount.replace(',', '')).toLocaleString('en')} (${legends.percentage}%)</strong></span>
                                </li>`);
                        }
                        text.push('</ul><label>* Your membership savings during the timeframe selected.</label>');
                        return text.join('');
                    },
                    maintainAspectRatio: false,
                    elements: {
                        center: {
                            text: {
                                amount: totalAmount ? `$${totalAmount}` : '',
                                saved: totalAmount ? 'saved*' : '',
                                totalsSpent: totalSpent ? `$${totalSpent} spent` : ''
                            }
                        }
                    },
                    legend: {
                        display: false
                    },
                    tooltips: {
                        callbacks: {
                            title: function (tooltipItems, data) {
                                return `${data.customLegends[tooltipItems[0].index].title} :`;
                            },
                            label: function (tooltipItems, data) {
                                return `$${data.customLegends[tooltipItems.index].amount} (${data.customLegends[tooltipItems.index].percentage}%)`;
                            }
                        }
                    }
                }
            });

            if (isLegendPartitionRequired) {
                document.getElementById('chart-legends').innerHTML = newchart.generateLegend();
            }
        }
    }, [dashboardInfo, isLegendPartitionRequired]);

    // Update chart on component mount and whenever dashboardInfo changes
    useEffect(() => {
        drawPieChart();
        return () => {
            if (newchart) {
                newchart.destroy();
            }
        };
    }, [drawPieChart]);

    // Render the chart and legends
    return (
        <>
            <Breakpoint
                onBreakpointChange={updateBreakpoint}
                onResize={updateBreakpoint}
            />
            <div className={styles.fullChartContainer} aria-hidden="true">
                {
                    get(dashboardInfo, 'savings', []).map((item) => (
                        item.type === 'CATEGORY' && item.savingsBreakdown
                            ? (
                                <>
                                    <div className={styles.canvasContainer} style={{ height: isBPSmall ? '300px' : `${chartHeight}px`, padding: isBPSmall ? `${chartPadding}px 0`: '36px 0' }}>
                                        <canvas id="Chart1" ref={fullchartRef} />
                                    </div>
                                    {isLegendPartitionRequired && (
                                        <div className={styles.chartCustomLegends}>
                                            <div id="chart-legends" />
                                        </div>
                                    )}
                                </>
                            )
                            : <div className={styles.noSavings} />
                    ))
                }
            </div>
        </>
    );
};

PieChartHub.defaultProps = {
    dashboardInfo: {},
    isLegendPartitionRequired: false,
    chartHeight: 400,
    chartPadding: 12
};

PieChartHub.propTypes = {
    dashboardInfo: PropTypes.object,
    isLegendPartitionRequired: PropTypes.bool,
    chartHeight: PropTypes.number,
    chartPadding: PropTypes.number
};

export default PieChartHub;
