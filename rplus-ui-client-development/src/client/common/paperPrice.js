// TODO: For now, hard-coding the membership plus price and regular price (sku 1149611). Ideally get via item service
const PAPER_PRICE_VALUE = 37.99;
const PAPER_REG_PRICE_VALUE = 64.49;

export const getPaperPrice = () => `$${PAPER_PRICE_VALUE}`;

export const getPaperSavingsPerUnit = () => PAPER_REG_PRICE_VALUE - PAPER_PRICE_VALUE;
