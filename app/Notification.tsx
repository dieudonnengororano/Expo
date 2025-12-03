import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React, { useEffect, useState } from "react";
import {
  FlatList,
  Image,
  Modal,
  SafeAreaView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

import { collection, getDocs } from "firebase/firestore";
import { db } from "../firebaseConfig";

export default function Notifications() {
  const router = useRouter();

  const [weekData, setWeekData] = useState([]);
  const [monthData, setMonthData] = useState([]);

  // State for full-screen modal
  const [modalVisible, setModalVisible] = useState(false);
  const [selectedImage, setSelectedImage] = useState(null);

  useEffect(() => {
    const fetchNotifications = async () => {
      const snap = await getDocs(collection(db, "notifications"));

      const notifications = snap.docs.map((doc) => {
        const d = doc.data();

        return {
          id: doc.id,
          action: d.Action || d.action || "",
          avatar: d["Avatar URL"] || d.avatar || "",
          post: d["Post URL"] || d.post || "",
          user: d.User || d.user || "",
          follow: d.Follow ?? d.follow ?? false,
          time: d.Time || d.time || "",
          empty: d.empty || false,
          createdAt: d.createdAt || null,
        };
      });

      // Sort into week/month
      const week = notifications.filter((n) => n.time.includes("h"));
      const month = notifications.filter((n) => n.time.includes("w"));

      setWeekData(week);
      setMonthData(month);
    };

    fetchNotifications();
  }, []);

  // Render a single notification row
  const renderItem = (item) => (
    <TouchableOpacity
      key={item.id}
      style={styles.row}
      onPress={() => router.push(`/Profile?uid=${item.user}`)}
    >
      {/* Avatar */}
      <Image source={{ uri: item.avatar }} style={styles.avatar} />

      {/* Text */}
      <View style={styles.textBox}>
        <Text style={styles.text}>
          <Text style={styles.username}>{item.user}</Text> {item.action}{" "}
          <Text style={styles.time}>{item.time}</Text>
        </Text>
      </View>

      {/* Right side: Follow button (static) or post image */}
      {item.action.toLowerCase().includes("following") ? (
        <View style={styles.followBtn}>
          <Text style={styles.followText}>Follow</Text>
        </View>
      ) : item.post && item.post !== "eave empty" ? (
        <TouchableOpacity
          onPress={() => {
            setSelectedImage(item.post);
            setModalVisible(true);
          }}
        >
          <Image source={{ uri: item.post }} style={styles.postImg} />
        </TouchableOpacity>
      ) : null}
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      {/* HEADER */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Notifications</Text>
      </View>

      {/* NOTIFICATIONS LIST */}
      <FlatList
        ListHeaderComponent={
          <>
            <Text style={styles.sectionTitle}>This Week</Text>
            {weekData.map((item) => renderItem(item))}

            <Text style={styles.sectionTitle}>This Month</Text>
            {monthData.map((item) => renderItem(item))}
          </>
        }
      />

      {/* Full-screen modal for images */}
      <Modal
        visible={modalVisible}
        transparent={true}
        animationType="fade"
        onRequestClose={() => setModalVisible(false)}
      >
        <TouchableOpacity
          style={styles.modalContainer}
          onPress={() => setModalVisible(false)}
        >
          <Image
            source={{ uri: selectedImage }}
            style={styles.fullImage}
            resizeMode="contain"
          />
        </TouchableOpacity>
      </Modal>

      {/* BOTTOM NAVIGATION */}
      <View style={styles.bottomNav}>
        <TouchableOpacity style={styles.iconContainer} onPress={() => router.push("/Home")}>
          <Ionicons name="home-outline" size={28} color="#000" />
        </TouchableOpacity>

        <TouchableOpacity style={styles.iconContainer} onPress={() => router.push("/Explore")}>
          <Ionicons name="compass-outline" size={28} color="#000" />
        </TouchableOpacity>

        <TouchableOpacity style={styles.addBtn}>
          <Ionicons name="add" size={28} color="white" />
        </TouchableOpacity>

        <TouchableOpacity style={styles.iconContainer}>
          <View style={styles.greenSquare}>
            <Ionicons name="notifications-outline" size={28} color="black" />
          </View>
        </TouchableOpacity>

        <TouchableOpacity style={styles.iconContainer} onPress={() => router.push("/Profile")}>
          <Ionicons name="person-outline" size={28} color="#000" />
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

/* ================== STYLES ================== */
const styles = StyleSheet.create({
  // Container
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },

  // Header
  header: {
    padding: 40,
    borderBottomWidth: 1,
    borderColor: "#eee",
  },
  headerTitle: {
    fontSize: 22,
    fontWeight: "bold",
  },

  // Section titles
  sectionTitle: {
    fontWeight: "bold",
    fontSize: 16,
    marginTop: 20,
    marginLeft: 16,
    marginBottom: 10,
  },

  // Notification row
  row: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  avatar: {
    width: 50,
    height: 50,
    borderRadius: 30,
  },
  textBox: {
    flex: 1,
    marginLeft: 10,
  },
  text: {
    fontSize: 14,
  },
  username: {
    fontWeight: "bold",
  },
  time: {
    color: "gray",
    fontSize: 12,
  },

  // Post image
  postImg: {
    width: 45,
    height: 45,
    borderRadius: 6,
  },

  // Follow button
  followBtn: {
    backgroundColor: "#A3E635",
    paddingHorizontal: 18,
    paddingVertical: 8,
    borderRadius: 8,
  },
  followText: {
    fontWeight: "bold",
  },

  // Bottom navigation
  bottomNav: {
    height: 70,
    borderTopWidth: 1,
    borderColor: "#eee",
    flexDirection: "row",
    justifyContent: "space-around",
    alignItems: "center",
  },
  iconContainer: {
    width: 60,
    height: 60,
    justifyContent: "center",
    alignItems: "center",
  },
  greenSquare: {
    width: 40,
    height: 40,
    backgroundColor: "#4CAF50",
    borderRadius: 5,
    justifyContent: "center",
    alignItems: "center",
  },
  addBtn: {
    backgroundColor: "black",
    padding: 10,
    borderRadius: 12,
  },

  // Modal
  modalContainer: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.9)",
    justifyContent: "center",
    alignItems: "center",
  },
  fullImage: {
    width: "100%",
    height: "100%",
  },
});
