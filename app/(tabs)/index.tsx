import {
  ActivityIndicator,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import React, { useEffect, useState } from "react";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import Header from "@/components/Header";
import SearchBar from "@/components/SearchBar";
import axios from "axios";
import { NewsDataType } from "@/types";
import BreakingNews from "@/components/BreakingNews";
import Categories from "@/components/Categories";
import NewsList from "@/components/NewsList";
import Loading from "@/components/Loading";

type Props = {};

const Page = (props: Props) => {
  const { top: safeTop } = useSafeAreaInsets();
  const [breakingNews, setBreakingNews] = React.useState<NewsDataType[]>([]);
  const [news, setNews] = React.useState<NewsDataType[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const getBreakingNews = async () => {
    try {
      const URL = `https://newsdata.io/api/1/news?apikey=${process.env.EXPO_PUBLIC_API_KEY}&q=trending%20&language=en&removeduplicate=1&size=5`;
      const response = await axios.get(URL);
      if (response && response.data && response.data.results) {
        setBreakingNews(response.data.results);
        setIsLoading(false);
      }
    } catch (error) {
      console.log("Error fetching breaking news:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const getNews = async (category: string = "") => {
    try {
      let categoryString = category ? `&category=${category}` : "";
      setIsLoading(true);
      const URL = `https://newsdata.io/api/1/news?apikey=${process.env.EXPO_PUBLIC_API_KEY}&language=en&removeduplicate=1&size=10${categoryString}`;
      const response = await axios.get(URL);
      if (response && response.data && response.data.results) {
        setNews(response.data.results);
        setIsLoading(false);
      }
    } catch (error) {
      console.log("Error fetching breaking news:", error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    getBreakingNews();
    getNews();
  }, []);

  const onCatChanged = (category: string) => {
    console.log("Selected category:", category);
    setNews([]); // Clear previous news
    getNews(category); // Fetch news for the selected category
  };

  return (
    <ScrollView style={[styles.container, { paddingTop: safeTop }]}>
      <Header />
      <SearchBar withHorizontalPadding={true} setSearchQuery={() => {}} />
      {isLoading ? (
        <Loading size={"large"} />
      ) : (
        <BreakingNews newsList={breakingNews} />
      )}
      <Categories onCategoryChanged={onCatChanged} />
      <NewsList newsList={news} />
    </ScrollView>
  );
};

export default Page;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
