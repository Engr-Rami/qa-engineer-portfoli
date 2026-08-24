import {
  COUNTRIES,
  formatPhoneNumber,
  type CountryOption,
} from "@/lib/countries";

type PhoneFieldsProps = {
  countryLabel: string;
  phoneLabel: string;
  countryCode: string;
  phone: string;
  onCountryChange: (countryCode: string) => void;
  onPhoneChange: (phone: string) => void;
  phoneId?: string;
  countryId?: string;
  phoneRequired?: boolean;
};

export function PhoneFields({
  countryLabel,
  phoneLabel,
  countryCode,
  phone,
  onCountryChange,
  onPhoneChange,
  phoneId = "phone",
  countryId = "country",
  phoneRequired = false,
}: PhoneFieldsProps) {
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      <div>
        <label
          htmlFor={countryId}
          className="mb-2 block text-sm font-medium text-slate-700"
        >
          {countryLabel}
        </label>
        <select
          id={countryId}
          name={countryId}
          required
          value={countryCode}
          onChange={(event) => onCountryChange(event.target.value)}
          className="form-input"
        >
          {COUNTRIES.map((country: CountryOption) => (
            <option key={country.code} value={country.code}>
              {country.dialCode
                ? `${country.name} (${country.dialCode})`
                : country.name}
            </option>
          ))}
        </select>
      </div>
      <div>
        <label
          htmlFor={phoneId}
          className="mb-2 block text-sm font-medium text-slate-700"
        >
          {phoneLabel}
        </label>
        <input
          id={phoneId}
          name={phoneId}
          type="tel"
          inputMode="tel"
          autoComplete="tel-national"
          required={phoneRequired}
          value={phone}
          onChange={(event) => onPhoneChange(event.target.value)}
          placeholder="100 689 7014"
          className="form-input"
        />
      </div>
    </div>
  );
}

export function formatPhoneForReview(countryCode: string, phone: string) {
  const trimmed = phone.trim();
  if (!trimmed) return "—";
  return formatPhoneNumber(countryCode, phone);
}
