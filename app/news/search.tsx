import {
  FlatList,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import React, { useEffect, useState } from "react";
import { Link, router, Stack, useLocalSearchParams } from "expo-router";
import axios from "axios";
import { NewsDataType } from "@/types";
import { Ionicons } from "@expo/vector-icons";
import Loading from "@/components/Loading";
import { NewsItem } from "@/components/NewsList";

type Props = {};

const Page = (props: Props) => {
  const [isLoading, setIsLoading] = useState(true);
  const [news, setNews] = useState<NewsDataType[]>([]);
  const { query, category, country } = useLocalSearchParams<{
    query: string;
    category: string;
    country: string;
  }>();

  const getNews = async () => {
    try {
      let categoryString = category ? `&category=${category}` : "";
      let countryString = country ? `&country=${country}` : "";
      let queryString = query ? `&q=${query}` : "";

      setIsLoading(true);

      const URL = `https://newsdata.io/api/1/news?apikey=${process.env.EXPO_PUBLIC_API_KEY}&language=en&removeduplicate=1&size=10`;
      const response = await axios.get(URL, {
        params: {
          category: categoryString ? category : undefined,
          country: countryString ? country : undefined,
          q: queryString ? query : undefined,
        },
      });
      if (response && response.data && response.data.results) {
        setNews(response.data.results);
        setIsLoading(false);
      }
    } catch (error) {
      console.log("Error fetching news:", error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    getNews();
  }, []);

  return (
    <>
      <Stack.Screen
        options={{
          headerLeft: () => (
            <TouchableOpacity onPress={() => router.back()}>
              <Ionicons name="arrow-back" size={22} color="black" />
            </TouchableOpacity>
          ),
          title: "Search",
          headerTitleAlign: "center",
        }}
      />
      <View style={styles.container}>
        {isLoading ? (
          <Loading size={"large"} />
        ) : (
          <FlatList
            data={news}
            keyExtractor={(_, index) => `list_item${index}`}
            showsVerticalScrollIndicator={false}
            renderItem={({ index, item }) => {
              return (
                <Link key={index} href={`/news/${item.article_id}`} asChild>
                  <TouchableOpacity>
                    <NewsItem item={item} />
                  </TouchableOpacity>
                </Link>
              );
            }}
          />
        )}
      </View>
    </>
  );
};

export default Page;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    marginHorizontal: 20,
    marginVertical: 20,
  },
});
