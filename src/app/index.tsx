import React, { useEffect, useState } from "react";
import { View, FlatList, ActivityIndicator } from "react-native";
import { useFetch } from "../hooks/useFetch";
import { Post } from "../types/posts/Post";
import { RenderPost } from "../components/Post";
import { router } from "expo-router";

export default function PostsScreen() {
  const { findAll } = useFetch();
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadPosts() {
      try {
        const response = await findAll();
        setPosts(response.posts);
      } catch (e) {
        console.log("Erro ao carregar posts", e);
      } finally {
        setLoading(false);
      }
    }

    loadPosts();
  }, []);

  if (loading) {
    return (
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  return (
    <View style={{ flex: 1, padding: 12 }}>
      <FlatList
        data={posts}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <RenderPost
            post={item}
            onPress={() =>
              router.push({
                pathname: "/post/[id]",
                params: { id: String(item.id) },
              })
            }
          />
        )}
      />
    </View>
  );
}
