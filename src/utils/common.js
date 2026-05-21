/**
 * Calculating the reward points on basis of the product price.
 *
 * @param {Number} price - Price of the product.
 * @returns {Number} reward points.
 */
export const rewardPointsCalculation = (price) => {
  if (price < 0 || Number.isNaN(price) || typeof price !== "number") {
    throw new Error("Invalid price value");
  } else {
    const newPrice = Math.floor(price); //removing the decimal values

    if (newPrice > 100) {
      return 2 * (newPrice - 100) + 1 * 50;
    }
    if (newPrice >= 50 && newPrice <= 100) {
      return newPrice - 50;
    }
    if (newPrice < 50) {
      return 0;
    }
  }
};

// format the currency in USD
export const currencyFormatter = new Intl.NumberFormat("en-US", {
  maximumFractionDigits: 2,
});

/**
 * format the price value with $ sign and comma seperation.
 *
 * @param {Number} value - product price.
 * @returns {Number} price.
 */
export const usedPrice = {
  type: "number",
  valueFormatter: (value) => {
    let data = currencyFormatter.format(value);
    return data;
  },
};

/**
 * To find the unique customer Id.
 *
 * @param {Array} customerData - customer records.
 * @returns {Array} customer Ids.
 */
export const getUniqueCustomerData = (customerData, key, order) => {
  if (Array.isArray(customerData) && customerData?.length) {
    const CustomerIdsList = customerData.map((item) => item?.[key]);
    let uniqueCustomerIds = [...new Set(CustomerIdsList)];
    uniqueCustomerIds = sortCustomerData(uniqueCustomerIds, "", order);
    return uniqueCustomerIds;
  } else {
    throw new Error("No customer records available")
  }
};

/**
 * common sorting function
 *
 * @param {Array} data - Array of objects
 * @param {String} key - Object key to sort
 * @param {String} order - asc | desc
 * @returns {Array} sorted array
 */
export const sortCustomerData = (records = [], key = "", order = "desc") => {
  if (!Array.isArray(records)) {
     throw new Error("No customer records available");
  }
  return [...records].sort((currentValue, nextValue) => {
    let current = key ? currentValue?.[key] : currentValue;
    let next = key ? nextValue?.[key] : nextValue;

    // Handle null or undefined
    if (current == null) current = "";
    if (next == null) next = "";

    // Number sorting
    if (typeof current === "number" && typeof next === "number") {
      return order === "asc" ? current - next : next - current;
    }

    // String sorting
    const result = String(current).localeCompare(String(next), undefined, {
      numeric: true,
      sensitivity: "base",
    });
    return order === "asc" ? result : -result;
  });
};
