import  { useEffect, useState } from "react";
import {
  View,
  StyleSheet,
  Text,
  FlatList,
  Pressable,
  ScrollView,
  Image,
  ActivityIndicator,
  Alert,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import moment from "moment";
import * as WebBrowser from "expo-web-browser";

const API_KEY = "3ca798c4f49a4533a5fba4d590b6ebf0"; 
const CATEGORIES = [
  "Technology",
  "Business",
  "Health",
  "Sports",
  "Entertainment",
  "Science",
];

const NewsScreen = () => {
  const [articles, setArticles] = useState([]);
  const [refreshing, setRefreshing] = useState(false);
  const [loading, setLoading] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState("Technology");

  const getNews = async (category = "Technology") => {
    if (!API_KEY) {
      Alert.alert("Missing API key", "Please add your NewsAPI API_KEY in the file.");
      return;
    }

    try {
      setLoading(true);
      const url = `https://newsapi.org/v2/top-headlines?country=us&category=${category.toLowerCase()}&pageSize=50&apiKey=${API_KEY}`;
      const response = await fetch(url);
      const data = await response.json();

      if (data.status === "ok" && Array.isArray(data.articles)) {
        setArticles(data.articles);
      } else {
        Alert.alert("News Error", "Failed to fetch news.");
        setArticles([]);
      }
    } catch (error) {
      Alert.alert("Fetch Error", "Unable to fetch news. Check your connection.");
      setArticles([]);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    getNews(selectedCategory);
  }, [selectedCategory]);

  const handleRefresh = () => {
    setRefreshing(true);
    getNews(selectedCategory);
  };

  const openArticle = async (url) => {
    if (!url) {
      Alert.alert("No URL", "This article does not have a valid link.");
      return;
    }
    try {
      await WebBrowser.openBrowserAsync(url);
    } catch (e) {
      console.log("Browser open error:", e);
      Alert.alert("Error", "Unable to open the article.");
    }
  };

  const PLACEHOLDER = "https://via.placeholder.com/600x400.png?text=No+Image+Available";

  const renderArticle = ({ item }) => {
    const imageUri = item.urlToImage || PLACEHOLDER;
    const title = item.title || "Untitled";
    const description = item.description || "";
    const author = item.author || "Unknown";
    const sourceName = (item.source && item.source.name) || "Unknown";
    const publishedAt = item.publishedAt || new Date().toISOString();

    return (
      <Pressable style={styles.card} onPress={() => openArticle(item.url)}>
        <Image source={{ uri: imageUri }} style={styles.image} resizeMode="cover" />
        <View style={styles.content}>
          <Text style={styles.title}>{title}</Text>
          {description && (
            <Text style={styles.description} numberOfLines={3}>
              {description}
            </Text>
          )}
          <View style={styles.meta}>
            <Text style={styles.authorLabel}>
              by: <Text style={styles.author}>{author}</Text>
            </Text>
            <Text style={styles.date}>{moment(publishedAt).format("MMM Do YY")}</Text>
          </View>
          <Text style={styles.sourceLabel}>
            source: <Text style={styles.source}>{sourceName}</Text>
          </Text>
        </View>
      </Pressable>
    );
  };

  return (
  <SafeAreaView style={styles.container}>
    <Text style={styles.heading}>Discover News</Text>

    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      style={styles.categoryScroll}
      contentContainerStyle={styles.categoryContainer}
    >
      {CATEGORIES.map((cat) => (
        <Pressable
          key={cat}
          style={[
            styles.categoryButton,
            selectedCategory === cat && styles.categoryButtonActive,
          ]}
          onPress={() => {
            if (selectedCategory !== cat) {
              setSelectedCategory(cat);
            }
          }}
        >
          <Text
            style={[
              styles.categoryText,
              selectedCategory === cat && styles.categoryTextActive,
            ]}
          >
            {cat}
          </Text>
        </Pressable>
      ))}
    </ScrollView>

    {loading && !refreshing ? (
      <View style={styles.listLoader}>
        <ActivityIndicator size="large" />
      </View>
    ) : (
      <FlatList
        data={articles}
        renderItem={renderArticle}
        keyExtractor={(item) => item.url || item.title }
        refreshing={refreshing}
        onRefresh={handleRefresh}
        contentContainerStyle={{ paddingBottom: 40, paddingTop: 10 }}
        ListEmptyComponent={
          <View style={{ alignItems: "center", marginTop: 30 }}>
            <Text style={{ color: "#666" }}>No articles available.</Text>
          </View>
        }
      />
    )}
  </SafeAreaView>
);

};

export default NewsScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#ECDBBA",
  },
  card: {
    width: "90%",
    alignSelf: "center",
    borderRadius: 20,
    shadowOpacity: 0.3,
    shadowColor: "#000",
    shadowOffset: { height: 4, width: 0 },
    backgroundColor: "#fff",
    marginTop: 16,
    overflow: "hidden",
  },
  image: {
    height: 200,
    width: "100%",
  },
  content: {
    padding: 14,
  },
  title: {
    fontSize: 17,
    fontWeight: "600",
    marginTop: 6,
    color: "#111",
  },
  description: {
    fontSize: 15,
    fontWeight: "400",
    marginTop: 8,
    color: "#333",
  },
  meta: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 12,
  },
  authorLabel: {
    color: "#444",
  },
  author: {
    fontWeight: "bold",
    fontSize: 14,
  },
  date: {
    fontWeight: "bold",
    color: "#e63946",
    fontSize: 13,
  },
  sourceLabel: {
    marginTop: 10,
    color: "#444",
  },
  source: {
    color: "#e63946",
    fontWeight: "bold",
    fontSize: 15,
  },
  heading: {
    fontSize: 26,
    fontWeight: "bold",
    marginTop: 18,
    marginBottom: 8,
    color: "#333",
    paddingLeft: 20,
  },
  categoryScroll: {
    marginVertical: 8,
  },
  categoryContainer: {
    paddingHorizontal: 16,
    alignItems: "center",
  },
  categoryButton: {
    backgroundColor: "#f0f0f0",
    paddingVertical: 10,
    paddingHorizontal: 18,
    borderRadius: 20,
    marginRight: 10,
    borderWidth: 1,
    borderColor: "#ccc",
    alignItems: "center",
    justifyContent: "center",
    height: 44,
  },
  categoryButtonActive: {
    backgroundColor: "#C84B31",
    borderColor: "#e63946",
  },
  categoryText: {
    color: "#333",
    fontWeight: "700",
    fontSize: 15,
    textAlign: "center",
  },
  categoryTextActive: {
    color: "#fff",
  },
  listLoader: {
  flex: 1,
  justifyContent: "center",
  alignItems: "center",
}
});
