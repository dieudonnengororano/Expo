import { Ionicons, MaterialIcons } from "@expo/vector-icons";
import React from "react";
import {
    Dimensions,
    FlatList,
    Image,
    SafeAreaView,
    ScrollView,
    StatusBar,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";

// PHOTO GRID WITH UNIQUE IMAGES
const photos = Array.from({ length: 12 }, (_, i) => ({
  id: i.toString(),
  src: { uri: `https://i.pravatar.cc/150?img=${i + 1}` }, // unique avatar per item
}));

// MAIN PROFILE AVATAR (use the first photo)
const avatarSource = photos[0].src;

const screenWidth = Dimensions.get("window").width;
const GRID_ITEM_SIZE = Math.floor((screenWidth - 40) / 3); // 3 columns

export default function App() {
  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="dark-content" />
      <ScrollView contentContainerStyle={styles.container}>
        
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity style={styles.headerLeft}>
            <Ionicons name="chevron-back" size={26} color="#222" />
          </TouchableOpacity>

          <Text style={styles.headerTitle}>Profile</Text>

          <TouchableOpacity style={styles.headerRight}>
            <MaterialIcons name="more-vert" size={24} color="#222" />
          </TouchableOpacity>
        </View>

        {/* Profile Section */}
        <View style={styles.profileTop}>
          <Image source={avatarSource} style={styles.avatar} />

          <View style={styles.profileInfo}>
            <Text style={styles.name}>Jane Doe</Text>
            <Text style={styles.handle}>@janedoe</Text>

            <View style={styles.buttonsRow}>
              <TouchableOpacity style={styles.primaryBtn}>
                <Text style={styles.primaryBtnText}>Follow</Text>
              </TouchableOpacity>

              <TouchableOpacity style={styles.secondaryBtn}>
                <Text style={styles.secondaryBtnText}>Message</Text>
              </TouchableOpacity>

              <TouchableOpacity style={styles.editBtn}>
                <Ionicons name="ellipsis-horizontal" size={18} color="#333" />
              </TouchableOpacity>
            </View>

            <Text style={styles.bio}>
              Adventure seeker • Photographer • Coffee lover
            </Text>
          </View>
        </View>

        {/* Stats */}
        <View style={styles.statsRow}>
          <View style={styles.stat}>
            <Text style={styles.statNumber}>128</Text>
            <Text style={styles.statLabel}>Posts</Text>
          </View>

          <View style={styles.statDivider} />

          <View style={styles.stat}>
            <Text style={styles.statNumber}>5.6K</Text>
            <Text style={styles.statLabel}>Followers</Text>
          </View>

          <View style={styles.statDivider} />

          <View style={styles.stat}>
            <Text style={styles.statNumber}>312</Text>
            <Text style={styles.statLabel}>Following</Text>
          </View>
        </View>

        {/* Action Buttons */}
        <View style={styles.actionsRow}>
          <TouchableOpacity style={styles.actionItem}>
            <Ionicons name="grid-outline" size={20} color="#222" />
            <Text style={styles.actionLabel}>Posts</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.actionItem}>
            <Ionicons name="heart-outline" size={20} color="#222" />
            <Text style={styles.actionLabel}>Likes</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.actionItem}>
            <Ionicons name="bookmark-outline" size={20} color="#222" />
            <Text style={styles.actionLabel}>Saved</Text>
          </TouchableOpacity>
        </View>

        {/* PHOTO GRID */}
        <View style={styles.gridWrap}>
          <FlatList
            data={photos}
            keyExtractor={(item) => item.id}
            numColumns={3}
            scrollEnabled={false}
            renderItem={({ item }) => (
              <View style={styles.gridItem}>
                <Image source={item.src} style={styles.gridImage} />
              </View>
            )}
          />
        </View>

        <View style={{ height: 40 }} />
      </ScrollView>

      {/* Bottom Bar */}
      <View style={styles.bottomBar}>
        <TouchableOpacity style={styles.tab}>
          <Ionicons name="home-outline" size={22} color="#444" />
        </TouchableOpacity>

        <TouchableOpacity style={styles.tab}>
          <Ionicons name="search-outline" size={22} color="#444" />
        </TouchableOpacity>

        <TouchableOpacity style={styles.tab}>
          <Ionicons name="add-circle-outline" size={30} color="#2fbf5b" />
        </TouchableOpacity>

        <TouchableOpacity style={styles.tab}>
          <Ionicons name="notifications-outline" size={22} color="#444" />
        </TouchableOpacity>

        <TouchableOpacity style={styles.tab}>
          <Ionicons name="person-circle-outline" size={22} color="#444" />
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

// STYLES (unchanged)
const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: "#fff" },
  container: { paddingHorizontal: 16 },

  header: { height: 50, flexDirection: "row", alignItems: "center", marginTop: 10 },
  headerLeft: { width: 40 },
  headerRight: { width: 40, alignItems: "flex-end" },
  headerTitle: { flex: 1, fontSize: 18, textAlign: "center", fontWeight: "600" },

  profileTop: { flexDirection: "row", marginTop: 20 },
  avatar: { width: 96, height: 96, borderRadius: 12 },
  profileInfo: { marginLeft: 12, flex: 1 },

  name: { fontSize: 20, fontWeight: "700" },
  handle: { fontSize: 13, color: "#666", marginBottom: 8 },

  buttonsRow: { flexDirection: "row", alignItems: "center", marginBottom: 6 },
  primaryBtn: { backgroundColor: "#2fbf5b", paddingVertical: 8, paddingHorizontal: 14, borderRadius: 8 },
  primaryBtnText: { color: "#fff", fontWeight: "600" },

  secondaryBtn: { paddingVertical: 8, paddingHorizontal: 12, borderRadius: 8, borderWidth: 1, borderColor: "#ccc", marginLeft: 8 },
  secondaryBtnText: { fontWeight: "600" },

  editBtn: { marginLeft: 8, padding: 8, backgroundColor: "#eee", borderRadius: 8 },

  bio: { marginTop: 6, color: "#444" },

  statsRow: { marginTop: 20, flexDirection: "row", borderWidth: 1, borderColor: "#eee", paddingVertical: 14, borderRadius: 12, justifyContent: "space-around" },
  stat: { alignItems: "center" },
  statNumber: { fontSize: 16, fontWeight: "700" },
  statLabel: { fontSize: 12, color: "#777" },
  statDivider: { width: 1, backgroundColor: "#eee" },

  actionsRow: { marginTop: 20, flexDirection: "row", justifyContent: "space-around" },
  actionItem: { alignItems: "center" },
  actionLabel: { marginTop: 4, fontSize: 12 },

  gridWrap: { marginTop: 20 },
  gridItem: { width: GRID_ITEM_SIZE, height: GRID_ITEM_SIZE, margin: 4, borderRadius: 8, overflow: "hidden" },
  gridImage: { width: "100%", height: "100%" },

  bottomBar: { height: 60, borderTopWidth: 1, borderColor: "#eee", flexDirection: "row", alignItems: "center", justifyContent: "space-around" },
  tab: { width: 50, alignItems: "center" },
});
