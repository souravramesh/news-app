import NewsCard from "@/components/news/NewsCard";
import WeatherCard from "@/components/weather/WeatherCard";
import { spacing } from "@/constants/spacing";
import { useDebounce } from "@/hooks/useDebounce";
import { useLocation } from "@/hooks/useLocation";
import { fetchTopNews, NewsArticle, searchNews } from "@/services/newsApi";
import { useInfiniteQuery } from "@tanstack/react-query";
import { useState } from "react";
import { FlatList, StatusBar, StyleSheet, View } from "react-native";
import {
  ActivityIndicator,
  Button,
  Searchbar,
  Text,
  useTheme,
} from "react-native-paper";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Index() {
  const theme = useTheme();
  const [searchQuery, setSearchQuery] = useState("");
  const debouncedQuery = useDebounce(searchQuery, 500);
  const { countryCode, isLoading: isLocationLoading } = useLocation();

  const {
    data,
    isLoading,
    isError,
    error,
    refetch,
    isRefetching,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
  } = useInfiniteQuery({
    queryKey: ["news", debouncedQuery, countryCode],
    queryFn: ({ pageParam = 1 }) =>
      debouncedQuery.trim()
        ? searchNews(debouncedQuery, pageParam)
        : fetchTopNews(countryCode, pageParam),
    initialPageParam: 1,
    getNextPageParam: (lastPage, allPages) => {
      return lastPage.length > 0 ? allPages.length + 1 : undefined;
    },
    enabled: !isLocationLoading,
  });

  const articles = data?.pages.flat() || [];

  const renderItem = ({ item }: { item: NewsArticle }) => (
    <NewsCard article={item} />
  );

  const keyExtractor = (item: NewsArticle, index: number) =>
    `${item.url}-${index}`;

  if (isError) {
    return (
      <SafeAreaView
        style={[
          styles.centerContainer,
          { backgroundColor: theme.colors.background },
        ]}
      >
        <Text variant="displaySmall">📰</Text>
        <Text variant="bodyLarge">
          {error?.message || "Failed to load news. Please try again."}
        </Text>
        <Button mode="contained" onPress={() => refetch()}>
          Try Again
        </Button>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView
      style={[styles.container, { backgroundColor: theme.colors.background }]}
    >
      <StatusBar barStyle={theme.dark ? "light-content" : "dark-content"} />
      <WeatherCard />
      <Searchbar
        placeholder="Search news..."
        onChangeText={setSearchQuery}
        value={searchQuery}
        style={styles.searchbar}
      />
      {isLoading || isLocationLoading ? (
        <View style={[styles.centerContainer]}>
          <ActivityIndicator size="large" />
          <Text variant="bodyLarge">
            {isLocationLoading ? "Detecting location..." : "Loading news..."}
          </Text>
        </View>
      ) : (
        <FlatList
          data={articles}
          renderItem={renderItem}
          keyExtractor={keyExtractor}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
          refreshing={isRefetching}
          onRefresh={refetch}
          onEndReached={() => {
            if (hasNextPage && !isFetchingNextPage) {
              fetchNextPage();
            }
          }}
          onEndReachedThreshold={0.5}
          ListFooterComponent={
            isFetchingNextPage ? (
              <View style={styles.footerLoader}>
                <ActivityIndicator size="small" />
              </View>
            ) : null
          }
          ListEmptyComponent={
            <View style={styles.emptyContainer}>
              <Text variant="bodyLarge">
                {debouncedQuery.trim()
                  ? "No articles found for your search."
                  : "No news articles available."}
              </Text>
            </View>
          }
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: spacing.xl,
  },
  centerContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: spacing.lg,
    gap: spacing.md,
  },
  header: {
    paddingVertical: spacing.md,
  },
  searchbar: {
    marginVertical: spacing.md,
  },
  listContent: {
    paddingVertical: spacing.md,
    gap: spacing.lg,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  footerLoader: {
    paddingVertical: spacing.md,
    justifyContent: "center",
    alignItems: "center",
  },
});
