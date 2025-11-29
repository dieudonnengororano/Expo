import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React from "react";
import {
  FlatList,
  Image,
  Modal,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

const DATA = [
  {
    id: "1",
    username: "@john_098",
    image:
      "https://images.unsplash.com/photo-1517649763962-0c623066013b?auto=format&fit=crop&w=500&q=80",
    caption: "Landed my first kickflip today after weeks of practice! 🔥",
    likes: 45,
    comments: 3,
    category: "Team",
  },
  {
    id: "2",
    username: "@john_098",
    image:
      "https://c.pxhere.com/photos/81/7b/mountain_biking_cycling_mountain_bike_bike_sport_biking_exercise_cyclist-570039.jpg!d",
    caption: "Exploring the mountains",
    likes: 75,
    comments: 9,
    category: "Screen",
  },
  {
    id: "3",
    username: "@jane_doe",
    image:
      "https://images.unsplash.com/photo-1508780709619-79562169bc64?auto=format&fit=crop&w=500&q=80",
    caption: "Working on new task",
    likes: 62,
    comments: 4,
    category: "Computer",
  },
];

export default function App() {
  const router = useRouter();
  const [selectedImage, setSelectedImage] = React.useState<string | null>(null);

  const renderItem = ({ item }: any) => (
    <View style={styles.card}>
      {/* CATEGORY TAG */}
      <View style={styles.tag}>
        <Text style={styles.tagText}>{item.category}</Text>
      </View>

      {/* IMAGE */}
      <TouchableOpacity onPress={() => setSelectedImage(item.image)}>
        <Image source={{ uri: item.image }} style={styles.image} />
      </TouchableOpacity>

      {/* CONTENT */}
      <View style={styles.content}>
        <Text style={styles.username}>{item.username}</Text>
        <Text style={styles.caption}>{item.caption}</Text>

        {/* ACTIONS */}
        <View style={styles.actions}>
          <TouchableOpacity style={styles.iconRow}>
            <Ionicons name="heart-outline" size={20} />
            <Text style={styles.actionText}>{item.likes}</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.iconRow}>
            <Ionicons name="chatbubble-outline" size={20} />
            <Text style={styles.actionText}>{item.comments}</Text>
          </TouchableOpacity>

          <TouchableOpacity>
            <Ionicons name="share-social-outline" size={20} />
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      {/* HEADER */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Home page</Text>
      </View>

      {/* FEED */}
      <FlatList
        data={DATA}
        keyExtractor={(item) => item.id}
        showsVerticalScrollIndicator={false}
        renderItem={renderItem}
      />

      {/* FOOTER */}
      <View style={styles.bottomNav}>
        <TouchableOpacity
          style={styles.iconContainer}
          onPress={() => router.push("/Home")}
        >
          <View style={styles.greenSquare}>
            <Ionicons name="home-outline" size={28} color="black" />
          </View>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.iconContainer}
          onPress={() => router.push("/Explore")}
        >
          <Ionicons name="compass-outline" size={28} color="#000" />
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.addBtn}
          onPress={() => router.push("/Add")}
        >
          <Ionicons name="add" size={28} color="white" />
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.iconContainer}
          onPress={() => router.push("/Notification")}
        >
          <Ionicons name="notifications-outline" size={28} color="#000" />
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.iconContainer}
          onPress={() => router.push("/Profile")}
        >
          <Ionicons name="person-outline" size={28} color="#000" />
        </TouchableOpacity>
      </View>

      {/* IMAGE MODAL */}
      <Modal
        visible={!!selectedImage}
        transparent={true}
        animationType="fade"
        onRequestClose={() => setSelectedImage(null)}
      >
        <View style={styles.modalContainer}>
          <TouchableOpacity
            style={styles.modalClose}
            onPress={() => setSelectedImage(null)}
          >
            <Text style={{ fontSize: 28, color: "#fff" }}>✕</Text>
          </TouchableOpacity>
          <Image source={{ uri: selectedImage! }} style={styles.modalImage} />
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F6F6F6",
  },

  header: {
    padding: 16,
    backgroundColor: "#fff",
    borderBottomWidth: 1,
    borderTopWidth: 4,
    borderTopColor: "#7B3FE4",
  },

  headerTitle: {
    fontSize: 22,
    fontWeight: "bold",
  },

  card: {
    backgroundColor: "#fff",
    marginVertical: 10,
    marginHorizontal: 12,
    borderRadius: 12,
    overflow: "hidden",
    elevation: 3,
  },

  tag: {
    position: "absolute",
    top: 10,
    left: 10,
    backgroundColor: "#A3E635",
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
    zIndex: 10,
  },

  tagText: {
    fontSize: 12,
    fontWeight: "600",
  },

  image: {
    width: "100%",
    height: 230,
  },

  content: {
    padding: 12,
  },

  username: {
    fontWeight: "bold",
    marginBottom: 4,
  },

  caption: {
    color: "#444",
    marginBottom: 8,
  },

  actions: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingTop: 4,
  },

  iconRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },

  actionText: {
    fontSize: 12,
  },

  bottomNav: {
    height: 60,
    borderTopWidth: 1,
    borderColor: "#eee",
    flexDirection: "row",
    justifyContent: "space-around",
    alignItems: "center",
  },

  addBtn: {
    backgroundColor: "black",
    padding: 10,
    borderRadius: 12,
  },

  iconContainer: {
    justifyContent: "center",
    alignItems: "center",
    width: 60,
    height: 60,
  },

  greenSquare: {
    width: 40,
    height: 40,
    backgroundColor: "#4CAF50",
    borderRadius: 5,
    justifyContent: "center",
    alignItems: "center",
  },

  // --- MODAL STYLES ---
  modalContainer: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.95)",
    justifyContent: "center",
    alignItems: "center",
  },
  modalImage: { width: "100%", height: "80%", resizeMode: "contain" },
  modalClose: { position: "absolute", top: 50, right: 20, zIndex: 10 },
});
