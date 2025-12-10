// Currency conversion rate
const CURRENCY_RATE = 100; // 1 USD = 100 BDT

export const convertToBDT = (usdAmount) => {
  return (usdAmount * CURRENCY_RATE).toFixed(2);
};

export default CURRENCY_RATE;
