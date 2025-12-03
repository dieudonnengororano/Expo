import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { collection, getDocs, query } from "firebase/firestore";
import React, { useEffect, useState } from "react";
import {
  Image,
  Modal,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { db } from "../firebaseConfig";

export default function ExploreScreen() {
  const router = useRouter();
  const [people, setPeople] = useState([]);
  const [searchText, setSearchText] = useState("");
  const [modalVisible, setModalVisible] = useState(false);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  useEffect(() => {
    fetchPeople();
  }, []);

  const fetchPeople = async (search = "") => {
    try {
      const q = query(collection(db, "people"));
      const querySnapshot = await getDocs(q);
      const list: any[] = [];
      querySnapshot.forEach((doc) => {
        const data = doc.data();
        if (!search || data.name?.toLowerCase().includes(search.toLowerCase())) {
          list.push({ id: doc.id, ...data });
        }
      });
      setPeople(list);
    } catch (error) {
      console.log("Error fetching people:", error);
    }
  };

  const handleSearch = (text: string) => {
    setSearchText(text);
    fetchPeople(text);
  };

  const openImageModal = (uri: string) => {
    setSelectedImage(uri);
    setModalVisible(true);
  };

  const closeImageModal = () => {
    setSelectedImage(null);
    setModalVisible(false);
  };

  return (
    <View style={styles.container}>
      {/* HEADER */}
      <View style={styles.header}>
        <Text style={styles.title}>Explore & Discover</Text>
        <TouchableOpacity style={styles.filterBtn}>
          <Text style={styles.filterText}>⚙️</Text>
        </TouchableOpacity>
      </View>

      {/* SEARCH */}
      <TextInput
        placeholder="Search for people or hobbies"
        style={styles.searchInput}
        value={searchText}
        onChangeText={handleSearch}
      />

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* SUGGESTED PEOPLE */}
        <Text style={styles.sectionTitle}>Suggested People</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          {people.map((item) => (
            <View key={item.id} style={styles.card}>
              <TouchableOpacity onPress={() => openImageModal(item.image)}>
                <Image source={{ uri: item.image }} style={styles.cardImage} />
              </TouchableOpacity>
              <Text style={styles.name}>{item.name}</Text>
              <Text style={styles.hobby}>{item.hobby}</Text>
              <TouchableOpacity style={styles.followBtn}>
                <Text style={styles.followText}>Follow</Text>
              </TouchableOpacity>
            </View>
          ))}
        </ScrollView>

        {/* TRENDING POSTS */}
        <Text style={styles.sectionTitle}>Trending Posts</Text>
        <TouchableOpacity onPress={() => openImageModal("https://images.pexels.com/photos/724507/pexels-photo-724507.jpeg")}>
          <View style={styles.trendingCard}>
            <Image
              source={{ uri: "https://images.pexels.com/photos/724507/pexels-photo-724507.jpeg" }}
              style={styles.trendingImage}
            />
            <Text style={styles.trendingBadge}>Sunset</Text>
          </View>
        </TouchableOpacity>

        {/* TRY SOMETHING DIFFERENT */}
        <Text style={styles.sectionTitle}>Try Something Different</Text>
        <TouchableOpacity onPress={() => openImageModal("https://images.unsplash.com/photo-1501004318641-b39e6451bec6")}>
          <View style={styles.tryCard}>
            <Image
              source={{ uri: "https://images.unsplash.com/photo-1501004318641-b39e6451bec6" }}
              style={styles.tryImage}
            />
            <View>
              <Text style={styles.tryTitle}>Terrarium Making</Text>
              <Text style={styles.trySub}>Get started with mini gardens in glass!</Text>
            </View>
            <TouchableOpacity style={styles.addBtn}>
              <Text style={styles.addText}>+</Text>
            </TouchableOpacity>
          </View>
        </TouchableOpacity>
      </ScrollView>

      {/* IMAGE MODAL */}
      <Modal visible={modalVisible} transparent={true} animationType="fade">
        <View style={styles.modalContainer}>
          <TouchableOpacity style={styles.modalClose} onPress={closeImageModal}>
            <Text style={styles.modalCloseText}>✕</Text>
          </TouchableOpacity>
          {selectedImage && (
            <Image source={{ uri: selectedImage }} style={styles.modalImage} />
          )}
        </View>
      </Modal>

      {/* BOTTOM NAV */}
      <View style={styles.bottomNav}>
        <TouchableOpacity onPress={() => router.push("/Home")} style={styles.iconContainer}>
          <Ionicons name="home-outline" size={28} />
        </TouchableOpacity>
        <TouchableOpacity onPress={() => router.push("/Explore")} style={styles.iconContainer}>
          <View style={styles.greenSquare}>
            <Ionicons name="compass-outline" size={28} color="black" />
          </View>
        </TouchableOpacity>
        <TouchableOpacity onPress={() => router.push("/Add")} style={styles.iconContainer}>
          <View style={styles.blackSquare}>
            <Ionicons name="add" size={28} color="white" />
          </View>
        </TouchableOpacity>
        <TouchableOpacity onPress={() => router.push("/Notification")} style={styles.iconContainer}>
          <Ionicons name="notifications-outline" size={28} />
        </TouchableOpacity>
        <TouchableOpacity onPress={() => router.push("/Profile")} style={styles.iconContainer}>
          <Ionicons name="person-outline" size={28} />
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff", paddingHorizontal: 16, paddingTop: 50 },
  header: { flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
  title: { fontSize: 22, fontWeight: "bold" },
  filterBtn: { padding: 8 },
  filterText: { fontSize: 20 },
  searchInput: { backgroundColor: "#f2f2f2", borderRadius: 10, padding: 12, marginVertical: 15 },
  sectionTitle: { fontSize: 18, fontWeight: "600", marginVertical: 10 },
  card: { width: 160, backgroundColor: "#f9f9f9", borderRadius: 15, padding: 10, marginRight: 12 },
  cardImage: { height: 100, borderRadius: 12 },
  name: { fontWeight: "bold", marginTop: 5 },
  hobby: { fontSize: 12, color: "gray" },
  followBtn: { backgroundColor: "#d6f5c9", paddingVertical: 6, borderRadius: 20, marginTop: 8 },
  followText: { textAlign: "center", fontWeight: "600" },
  trendingCard: { borderRadius: 15, overflow: "hidden", marginBottom: 15 },
  trendingImage: { height: 200, width: "100%" },
  trendingBadge: { position: "absolute", bottom: 10, left: 10, backgroundColor: "#d6f5c9", paddingHorizontal: 10, paddingVertical: 5, borderRadius: 20, fontWeight: "bold" },
  tryCard: { flexDirection: "row", alignItems: "center", backgroundColor: "#f2f2f2", borderRadius: 15, padding: 10, marginBottom: 80 },
  tryImage: { width: 70, height: 70, borderRadius: 12, marginRight: 10 },
  tryTitle: { fontWeight: "bold" },
  trySub: { color: "gray", fontSize: 12, width: 180 },
  addBtn: { marginLeft: "auto", backgroundColor: "#d6f5c9", paddingHorizontal: 14, paddingVertical: 6, borderRadius: 10 },
  addText: { fontSize: 20, fontWeight: "bold" },
  bottomNav: { position: "absolute", bottom: 0, left: 0, right: 0, height: 60, backgroundColor: "#fff", flexDirection: "row", justifyContent: "space-around", alignItems: "center", borderTopWidth: 1, borderColor: "#eee", borderRadius: 20 },
  iconContainer: { width: 60, height: 60, justifyContent: "center", alignItems: "center" },
  greenSquare: { width: 40, height: 40, backgroundColor: "#4CAF50", borderRadius: 5, justifyContent: "center", alignItems: "center" },
  blackSquare: { width: 40, height: 40, backgroundColor: "black", borderRadius: 12, justifyContent: "center", alignItems: "center" },

  // Modal
  modalContainer: { flex: 1, backgroundColor: "rgba(0,0,0,0.95)", justifyContent: "center", alignItems: "center" },
  modalImage: { width: "90%", height: "70%", borderRadius: 20 },
  modalClose: { position: "absolute", top: 50, right: 30, zIndex: 10 },
  modalCloseText: { color: "#fff", fontSize: 28, fontWeight: "bold" },
});
