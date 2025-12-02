import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React from "react";
import {
  FlatList,
  Image,
  SafeAreaView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

/* ================== DUMMY DATA ================== */
const weekData = [
  {
    id: "1",
    user: "sarah_020",
    action: "liked your post.",
    time: "1h",
    avatar: "https://randomuser.me/api/portraits/women/1.jpg",
    post: "https://images.unsplash.com/photo-1517649763962-0c623066013b?auto=format&fit=crop&w=200&q=80",
  },
  {
    id: "2",
    user: "jessy.19",
    action: "liked your post.",
    time: "2h",
    avatar: "https://randomuser.me/api/portraits/women/2.jpg",
    post: "https://images.unsplash.com/photo-1544367567-0f2fcb009e72?auto=format&fit=crop&w=200&q=80",
  },
  {
    id: "3",
    user: "michael_24",
    action: "started following you.",
    time: "5h",
    avatar: "https://randomuser.me/api/portraits/men/3.jpg",
    follow: true,
  },
  {
    id: "4",
    user: "jkenny",
    action: "liked your post.",
    time: "23h",
    avatar: "https://randomuser.me/api/portraits/men/4.jpg",
    post: "https://images.unsplash.com/photo-1508780709619-79562169bc64?auto=format&fit=crop&w=200&q=80",
  },
];

const monthData = [
  {
    id: "5",
    user: "eleoars_iii",
    action: "mentioned you in a comment.",
    time: "1w",
    avatar: "https://randomuser.me/api/portraits/women/5.jpg",
  },
];

/* ================== COMPONENT ================== */
export default function Notifications() {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.container}>
      {/* HEADER */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Notifications</Text>
      </View>

      <FlatList
        ListHeaderComponent={
          <>
            {/* THIS WEEK */}
            <Text style={styles.sectionTitle}>This Week</Text>

            {weekData.map((item) => (
              <TouchableOpacity
                key={item.id}
                style={styles.row}
                onPress={() => router.push(`/Profile?uid=${item.id}`)} // Navigate to Profile with uid
              >
                <Image source={{ uri: item.avatar }} style={styles.avatar} />

                <View style={styles.textBox}>
                  <Text style={styles.text}>
                    <Text style={styles.username}>{item.user}</Text> {item.action}{" "}
                    <Text style={styles.time}>{item.time}</Text>
                  </Text>
                </View>

                {item.follow ? (
                  <TouchableOpacity style={styles.followBtn}>
                    <Text style={styles.followText}>Follow</Text>
                  </TouchableOpacity>
                ) : (
                  <Image source={{ uri: item.post }} style={styles.postImg} />
                )}
              </TouchableOpacity>
            ))}

            {/* THIS MONTH */}
            <Text style={styles.sectionTitle}>This Month</Text>

            {monthData.map((item) => (
              <TouchableOpacity
                key={item.id}
                style={styles.row}
                onPress={() => router.push(`/Profile?uid=${item.id}`)} // Navigate to Profile
              >
                <Image source={{ uri: item.avatar }} style={styles.avatar} />

                <View style={styles.textBox}>
                  <Text style={styles.text}>
                    <Text style={styles.username}>{item.user}</Text> {item.action}{" "}
                    <Text style={styles.time}>{item.time}</Text>
                  </Text>
                </View>
              </TouchableOpacity>
            ))}
          </>
        }
      />
{/* BOTTOM NAVIGATION */}
<View style={styles.bottomNav}>
  <TouchableOpacity
    style={styles.iconContainer}
    onPress={() => router.push("/Home")}
  >
    <Ionicons name="home-outline" size={28} color="#000" />
  </TouchableOpacity>

  <TouchableOpacity style={styles.iconContainer}
  onPress={() => router.push("/Explore")}>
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

  <TouchableOpacity
    style={styles.iconContainer}
    onPress={() => router.push("/Profile")} // <- UPDATED: navigate to Profile screen
  >
    <Ionicons name="person-outline" size={28} color="#000" />
  </TouchableOpacity>
</View>

    </SafeAreaView>
  );
}


/* ================== STYLES ================== */
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },

  header: {
    padding: 40,
    borderBottomWidth: 1,
    borderColor: "#eee",
  },

  headerTitle: {
    fontSize: 22,
    fontWeight: "bold",
  },

  sectionTitle: {
    fontWeight: "bold",
    fontSize: 16,
    marginTop: 20,
    marginLeft: 16,
    marginBottom: 10,
  },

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

  postImg: {
    width: 45,
    height: 45,
    borderRadius: 6,
  },

  followBtn: {
    backgroundColor: "#A3E635",
    paddingHorizontal: 18,
    paddingVertical: 8,
    borderRadius: 8,
  },

  followText: {
    fontWeight: "bold",
  },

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
});
