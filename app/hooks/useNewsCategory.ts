import newsCategoryList from "@/constants/Categories";
import { useCallback, useState } from "react";

export const useNewsCategories = () => {
  const [newsCategories, setNewsCategories] = useState(newsCategoryList);

  const toggleNewsCategory = useCallback((id: number) => {
    setNewsCategories((prevCategories) => {
      return prevCategories.map((ctg) => {
        if (ctg.id === id) {
          return { ...ctg, selected: !ctg.selected };
        }
        return ctg;
      });
    });
  }, []);

  return {
    newsCategories,
    toggleNewsCategory,
  };
};
