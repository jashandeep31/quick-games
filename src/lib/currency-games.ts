import { shuffle } from "@/lib/alphabet-games";

export type CurrencyRecord = {
  country: string;
  currency: string;
};

export const CURRENCY_RECORDS: CurrencyRecord[] = [
  { country: "Australia", currency: "Australian dollar" },
  { country: "Brazil", currency: "Brazilian real" },
  { country: "Canada", currency: "Canadian dollar" },
  { country: "China", currency: "Chinese yuan" },
  { country: "Czech Republic", currency: "Czech koruna" },
  { country: "Denmark", currency: "Danish krone" },
  { country: "Egypt", currency: "Egyptian pound" },
  { country: "Hungary", currency: "Hungarian forint" },
  { country: "India", currency: "Indian rupee" },
  { country: "Japan", currency: "Japanese yen" },
  { country: "Mexico", currency: "Mexican peso" },
  { country: "New Zealand", currency: "New Zealand dollar" },
  { country: "Nigeria", currency: "Nigerian naira" },
  { country: "Norway", currency: "Norwegian krone" },
  { country: "Poland", currency: "Polish zloty" },
  { country: "Saudi Arabia", currency: "Saudi riyal" },
  { country: "South Africa", currency: "South African rand" },
  { country: "South Korea", currency: "South Korean won" },
  { country: "Switzerland", currency: "Swiss franc" },
  { country: "Thailand", currency: "Thai baht" },
  { country: "Turkey", currency: "Turkish lira" },
  { country: "United Arab Emirates", currency: "UAE dirham" },
  { country: "United Kingdom", currency: "British pound" },
  { country: "United States", currency: "US dollar" },
];

export function randomCurrencyRecordExcept(country: string) {
  const choices = CURRENCY_RECORDS.filter((record) => record.country !== country);
  return choices[Math.floor(Math.random() * choices.length)];
}

export function wrongCurrencies(correctCurrency: string) {
  return shuffle(
    CURRENCY_RECORDS.filter((record) => record.currency !== correctCurrency).map(
      (record) => record.currency,
    ),
  ).slice(0, 3);
}
