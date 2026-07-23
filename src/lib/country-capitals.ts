import { shuffle } from "@/lib/alphabet-games";

export type CountryCapitalRecord = {
  country: string;
  capital: string;
};

export const COUNTRY_CAPITAL_RECORDS: CountryCapitalRecord[] = [
  { country: "Argentina", capital: "Buenos Aires" },
  { country: "Australia", capital: "Canberra" },
  { country: "Brazil", capital: "Brasilia" },
  { country: "Canada", capital: "Ottawa" },
  { country: "China", capital: "Beijing" },
  { country: "Egypt", capital: "Cairo" },
  { country: "France", capital: "Paris" },
  { country: "Germany", capital: "Berlin" },
  { country: "Greece", capital: "Athens" },
  { country: "India", capital: "New Delhi" },
  { country: "Indonesia", capital: "Jakarta" },
  { country: "Italy", capital: "Rome" },
  { country: "Japan", capital: "Tokyo" },
  { country: "Kenya", capital: "Nairobi" },
  { country: "Mexico", capital: "Mexico City" },
  { country: "Nigeria", capital: "Abuja" },
  { country: "Norway", capital: "Oslo" },
  { country: "Poland", capital: "Warsaw" },
  { country: "Portugal", capital: "Lisbon" },
  { country: "South Africa", capital: "Pretoria" },
  { country: "South Korea", capital: "Seoul" },
  { country: "Spain", capital: "Madrid" },
  { country: "Thailand", capital: "Bangkok" },
  { country: "Turkey", capital: "Ankara" },
  { country: "United Arab Emirates", capital: "Abu Dhabi" },
  { country: "United Kingdom", capital: "London" },
  { country: "United States", capital: "Washington, D.C." },
  { country: "Vietnam", capital: "Hanoi" },
];

export function randomCountryCapitalExcept(country: string) {
  const choices = COUNTRY_CAPITAL_RECORDS.filter((record) => record.country !== country);
  return choices[Math.floor(Math.random() * choices.length)];
}

export function wrongCapitals(correctCapital: string) {
  return shuffle(
    COUNTRY_CAPITAL_RECORDS.filter((record) => record.capital !== correctCapital).map(
      (record) => record.capital,
    ),
  ).slice(0, 3);
}
