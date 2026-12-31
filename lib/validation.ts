const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
/** Digits, spaces and + ( ) - only, 6–20 characters, containing at least 6 digits. */
const PHONE_PATTERN = /^(?=(?:\D*\d){6})[\d\s+()-]{6,20}$/;

const isEmail = (value: string) => EMAIL_PATTERN.test(value.trim());

export type FieldErrors<T extends string> = Partial<Record<T, string>>;

type Rule = (value: string) => string | undefined;

export const rules = {
  required:
    (label: string): Rule =>
    (value) =>
      value.trim() ? undefined : `${label} is required.`,
  email: (): Rule => (value) => (isEmail(value) ? undefined : "Enter a valid email address."),
  phone: (): Rule => (value) => (PHONE_PATTERN.test(value.trim()) ? undefined : "Enter a valid phone number."),
  minLength:
    (label: string, length: number): Rule =>
    (value) =>
      value.trim().length >= length ? undefined : `${label} must be at least ${length} characters.`,
  maxLength:
    (label: string, length: number): Rule =>
    (value) =>
      value.trim().length <= length ? undefined : `${label} must be at most ${length} characters.`,
};

/** Run each field's rules in order and return the first error per field. */
export function validate<T extends string>(values: Record<T, string>, schema: Record<T, Rule[]>): FieldErrors<T> {
  const errors: FieldErrors<T> = {};
  for (const field of Object.keys(schema) as T[]) {
    const error = schema[field].map((rule) => rule(values[field])).find(Boolean);
    if (error) errors[field] = error;
  }
  return errors;
}
