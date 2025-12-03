

import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React, { useEffect, useState } from "react";
import {
  FlatList,
  Image,
  Modal,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

// ✅ Firestore imports
import { getAuth } from "firebase/auth"; // Firebase Auth to get current user
import { collection, deleteDoc, doc, onSnapshot } from "firebase/firestore";
import { db } from "../firebaseConfig"; // <-- make sure this path is correct

export default function App() {
  const router = useRouter();
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [DATA, setDATA] = useState<any[]>([]);

  // Get current logged-in user from Firebase Authentication
  const auth = getAuth();
  const currentUser = auth.currentUser; // This will give you the logged-in user object

  // ✅ Load Firestore data
  useEffect(() => {
    const unsub = onSnapshot(collection(db, "posts"), (snapshot) => {
      const list = snapshot.docs.map((doc) => {
        const data = doc.data();

        return {
          id: doc.id,
          username: data.username || "@unknown",
          image: data.image || "",
          caption: data.caption || "",
          likes: Number(data.likes) || 0,
          comments: Number(data.comments) || 0,
          category: data.category || "General",
        };
      });

      // Manually override the first image to your desired one
      if (list.length > 0) {
        list[0].image = "https://images.unsplash.com/photo-1517649763962-0c623066013b?auto=format&fit=crop&w=500&q=80"; // First image update
      }

      setDATA(list);
    });

    return () => unsub();
  }, []);

  // ✅ Function to delete a post from Firestore
  const deletePost = async (postId: string) => {
    try {
      const postRef = doc(db, "posts", postId);  // Get reference to the post in Firestore
      await deleteDoc(postRef);  // Delete the post from Firestore

      // Remove the post from the local state (UI update)
      setDATA((prevData) => prevData.filter((item) => item.id !== postId));
    } catch (error) {
      console.error("Error deleting post: ", error);
    }
  };

  // Render each post item
  const renderItem = ({ item }: any) => (
    <View style={styles.card}>
      <View style={styles.tag}>
        <Text style={styles.tagText}>{item.category}</Text>
      </View>

      <TouchableOpacity onPress={() => setSelectedImage(item.image)}>
        <Image source={{ uri: item.image }} style={styles.image} />
      </TouchableOpacity>

      <View style={styles.content}>
        <Text style={styles.username}>{item.username}</Text>
        <Text style={styles.caption}>{item.caption}</Text>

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

          {/* DELETE BUTTON */}
          {/* Only show the delete button if the current user is the owner of the post */}
          {currentUser?.uid === item.username && (
            <TouchableOpacity onPress={() => deletePost(item.id)}>
              <Ionicons name="trash-outline" size={20} color="red" />
            </TouchableOpacity>
          )}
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

      {/* FEED — now using Firestore DATA */}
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
    padding: 0,
  },

  header: {
    padding: 40,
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
  },

  greenSquare: {
    width: 40,
    height: 40,
    backgroundColor: "#4CAF50",
    borderRadius: 5,
    justifyContent: "center",
    alignItems: "center",
  },

  modalContainer: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.95)",
    justifyContent: "center",
    alignItems: "center",
  },

  modalImage: {
    width: "100%",
    height: "80%",
    resizeMode: "contain",
  },

  modalClose: {
    position: "absolute",
    top: 50,
    right: 20,
    zIndex: 10,
  },
});
