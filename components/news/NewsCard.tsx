import { NewsArticle } from "@/services/newsApi";
import { formatTimeAgo } from "@/utils/helpers";
import React from "react";
import { Linking, StyleSheet, View } from "react-native";
import { Card, Text, useTheme } from "react-native-paper";

interface NewsCardProps {
  article: NewsArticle;
}

const NewsCard = ({ article }: NewsCardProps) => {
  const theme = useTheme();

  const handlePress = async () => {
    try {
      const supported = await Linking.canOpenURL(article.url);
      if (supported) {
        await Linking.openURL(article.url);
      }
    } catch (error) {
      console.error("Error opening URL:", error);
    }
  };

  return (
    <Card onPress={handlePress} mode="elevated">
      {article.image && (
        <Card.Cover source={{ uri: article.image }} style={styles.cover} />
      )}
      <Card.Content style={styles.content}>
        <Text variant="titleMedium" numberOfLines={2}>
          {article.title}
        </Text>

        {article.description && (
          <Text variant="bodyMedium" numberOfLines={3}>
            {article.description}
          </Text>
        )}

        <View style={styles.footer}>
          <Text variant="labelSmall" style={{ color: theme.colors.primary }}>
            {article.source.name}
          </Text>
          <Text variant="labelSmall">{formatTimeAgo(article.publishedAt)}</Text>
        </View>
      </Card.Content>
    </Card>
  );
};

const styles = StyleSheet.create({
  cover: {
    height: 180,
  },
  content: {
    paddingTop: 12,
    gap: 8,
  },
  footer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 4,
  },
});

export default NewsCard;
