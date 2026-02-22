import CountryList from "@/constants/CountryList";
import { useCallback, useState } from "react";

export const useNewsCountries = () => {
  const [newsCountries, setNewsCountries] = useState(CountryList);

  const toggleNewsCountry = useCallback((id: number) => {
    setNewsCountries((prevCategories) => {
      return prevCategories.map((country, index) => {
        if (index === id) {
          return { ...country, selected: !country.selected };
        }
        return country;
      });
    });
  }, []);

  return {
    newsCountries,
    toggleNewsCountry,
  };
};
