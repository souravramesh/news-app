import axios from "axios";

const API_KEY = process.env.EXPO_PUBLIC_GNEWS_API_KEY;
const BASE_URL = "https://gnews.io/api/v4";

export interface NewsArticle {
  title: string;
  description: string;
  content: string;
  url: string;
  image: string | null;
  publishedAt: string;
  source: {
    name: string;
    url: string;
  };
}

interface GNewsResponse {
  totalArticles: number;
  articles: NewsArticle[];
}

export const fetchTopNews = async (
  country?: string,
  page: number = 1
): Promise<NewsArticle[]> => {
  const countryParam = country ? `&country=${country}` : "";
  const response = await axios.get<GNewsResponse>(
    `${BASE_URL}/top-headlines?category=general&lang=en${countryParam}&page=${page}&apikey=${API_KEY}`
  );
  return response.data.articles;
};

export const searchNews = async (
  query: string,
  page: number = 1
): Promise<NewsArticle[]> => {
  const response = await axios.get<GNewsResponse>(
    `${BASE_URL}/search?q=${encodeURIComponent(
      query
    )}&lang=en&page=${page}&apikey=${API_KEY}`
  );
  return response.data.articles;
};
