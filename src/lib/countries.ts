export type CountryOption = {
  code: string;
  name: string;
  dialCode: string;
};

export const DEFAULT_COUNTRY_CODE = "EG";

export const COUNTRIES: CountryOption[] = [
  { code: "EG", name: "Egypt", dialCode: "+20" },
  { code: "SA", name: "Saudi Arabia", dialCode: "+966" },
  { code: "AE", name: "United Arab Emirates", dialCode: "+971" },
  { code: "QA", name: "Qatar", dialCode: "+974" },
  { code: "KW", name: "Kuwait", dialCode: "+965" },
  { code: "BH", name: "Bahrain", dialCode: "+973" },
  { code: "OM", name: "Oman", dialCode: "+968" },
  { code: "JO", name: "Jordan", dialCode: "+962" },
  { code: "LB", name: "Lebanon", dialCode: "+961" },
  { code: "PK", name: "Pakistan", dialCode: "+92" },
  { code: "IN", name: "India", dialCode: "+91" },
  { code: "GB", name: "United Kingdom", dialCode: "+44" },
  { code: "US", name: "United States", dialCode: "+1" },
  { code: "CA", name: "Canada", dialCode: "+1" },
  { code: "DE", name: "Germany", dialCode: "+49" },
  { code: "FR", name: "France", dialCode: "+33" },
  { code: "AU", name: "Australia", dialCode: "+61" },
  { code: "OTHER", name: "Other", dialCode: "" },
];

export function getCountryByCode(code: string) {
  return COUNTRIES.find((country) => country.code === code);
}

export function getCountryLabel(code: string) {
  const country = getCountryByCode(code);
  if (!country) return code;
  return country.dialCode
    ? `${country.name} (${country.dialCode})`
    : country.name;
}

export function formatPhoneNumber(countryCode: string, phone: string) {
  const trimmed = phone.trim();
  if (!trimmed) return "Not provided";

  const country = getCountryByCode(countryCode);
  if (!country?.dialCode) return trimmed;

  return `${country.dialCode} ${trimmed}`;
}
