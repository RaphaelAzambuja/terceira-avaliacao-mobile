
import { useLocalSearchParams } from "expo-router";
import React, { useEffect, useState } from "react";
import {
  ActivityIndicator,
  FlatList,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { useAxios } from "../../hooks/useAxios";
import { useFetch } from "../../hooks/useFetch";
import { Comment } from "../../types/comments/Comment";
import { Post } from "../../types/posts/Post";

export default function PostScreen() {
  const { id } = useLocalSearchParams();
  const { findAllById } = useAxios();
  const { findById } = useFetch();

  const [post, setPost] = useState<Post | null>(null);
  const [comments, setComments] = useState<Comment[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadData() {
      try {
        const postData = await findById(Number(id));
        const commentsData = await findAllById(Number(id));

        setPost(postData);
        setComments(commentsData);
      } catch (err) {
        console.log("Erro ao carregar post e comentários", err);
      } finally {
        setLoading(false);
      }
    }

    loadData();
  }, [id]);

  if (loading || !post) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>{post.title}</Text>
      <Text style={styles.body}>{post.body}</Text>

      <View style={styles.meta}>
        <Text>👤 User {post.userId}</Text>
        <Text>👁️ {post.views}</Text>
        <Text>👍 {post.reactions.likes}</Text>
        <Text>👎 {post.reactions.dislikes}</Text>
      </View>

      <View style={styles.tags}>
        {post.tags.map((tag) => (
          <Text key={tag} style={styles.tag}>
            #{tag}
          </Text>
        ))}
      </View>

      <Text style={styles.sectionTitle}>Comentários</Text>

      {comments.length === 0 ? (
        <Text style={styles.noComments}>Nenhum comentário ainda.</Text>
      ) : (
        <FlatList
          scrollEnabled={false}
          data={comments}
          keyExtractor={(item) => item.id.toString()}
          renderItem={({ item }) => (
            <View style={styles.comment}>
              <Text style={styles.user}>@{item.user.username}</Text>
              <Text style={styles.commentText}>{item.body}</Text>
              <Text style={styles.likes}>👍 {item.likes}</Text>
            </View>
          )}
        />
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    padding: 16,
  },
  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 10,
  },
  body: {
    fontSize: 16,
    marginBottom: 10,
    color: "#333",
  },
  meta: {
    flexDirection: "row",
    gap: 12,
    marginBottom: 8,
  },
  tags: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
    marginBottom: 20,
  },
  tag: {
    backgroundColor: "#eee",
    paddingVertical: 4,
    paddingHorizontal: 8,
    borderRadius: 8,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 8,
  },
  noComments: {
    fontStyle: "italic",
    color: "#666",
  },
  comment: {
    backgroundColor: "#f5f5f5",
    padding: 10,
    borderRadius: 8,
    marginBottom: 10,
  },
  user: {
    fontWeight: "bold",
    marginBottom: 2,
  },
  commentText: {
    fontSize: 14,
    marginBottom: 4,
  },
  likes: {
    fontSize: 12,
    color: "#555",
  },
});
