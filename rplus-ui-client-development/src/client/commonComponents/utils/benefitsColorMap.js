const colorMap = {
    CUSTOM_PICK_SAVINGS: '190, 233, 250',
    PAPER_SAVINGS: '18, 111, 165',
    INK_TONER_REWARDS: '253, 207, 19',
    INK_RECYCLING_REWARDS: '255, 243, 101',
    OTHERS: '204, 0, 0',
    SHIPPING_SAVINGS: '93, 0, 99',
    BEP: '112, 192, 239',
    OTHER: '204, 0, 0',
    BREAKROOM_SAVINGS: '112, 192, 239',
    LOD: '93, 0, 99',
    CLEANING_SAVINGS: '190, 233, 250',
    MORE_ACCOUNT_SAVINGS: '244, 127,32',
    PRICE_MATCH_CREDITS: '244, 127,32'
};

function BenefitsColorMap () {
    this.sectorColors = [];
    this.backgrndColors = [];

    this.addColor = (benefitId) => {
        const rgb = colorMap[benefitId];
        this.sectorColors.push(`rgba(${rgb}, 1)`);
        this.backgrndColors.push(`rgba(${rgb}, 0.15)`);
    };
}

export default BenefitsColorMap;
