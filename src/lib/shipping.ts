export const SHIPPING_RATES = {
  TAMIL_NADU_INR: 48,
  OUTSIDE_TAMIL_NADU_INR: 98,
  INTERNATIONAL_INR: 1499,
} as const;

export const INDIAN_STATES = [
  "Tamil Nadu",
  "Andhra Pradesh",
  "Arunachal Pradesh",
  "Assam",
  "Bihar",
  "Chhattisgarh",
  "Delhi",
  "Goa",
  "Gujarat",
  "Haryana",
  "Himachal Pradesh",
  "Jammu and Kashmir",
  "Jharkhand",
  "Karnataka",
  "Kerala",
  "Madhya Pradesh",
  "Maharashtra",
  "Manipur",
  "Meghalaya",
  "Mizoram",
  "Nagaland",
  "Odisha",
  "Puducherry",
  "Punjab",
  "Rajasthan",
  "Sikkim",
  "Telangana",
  "Tripura",
  "Uttar Pradesh",
  "Uttarakhand",
  "West Bengal",
] as const;

export function calculateShippingINR(country: string, state: string): number {
  const normalizedCountry = country.trim().toLowerCase();
  if (normalizedCountry !== "india") {
    return SHIPPING_RATES.INTERNATIONAL_INR;
  }
  const normalizedState = state.trim().toLowerCase();
  if (
    normalizedState === "tamil nadu" ||
    normalizedState === "tamilnadu" ||
    normalizedState === "tn"
  ) {
    return SHIPPING_RATES.TAMIL_NADU_INR;
  }
  return SHIPPING_RATES.OUTSIDE_TAMIL_NADU_INR;
}
