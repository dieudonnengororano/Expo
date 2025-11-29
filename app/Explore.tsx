

import { Ionicons } from "@expo/vector-icons"; // Ensure you have this import for Ionicons
import { useRouter } from "expo-router"; // Import useRouter for navigation
import React from "react";
import { Image, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";

export default function ExploreScreen() {
const router = useRouter(); // Initialize the router for navigation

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
<TextInput placeholder="Search for hobbies or people" style={styles.searchInput} />

<ScrollView showsVerticalScrollIndicator={false}>
{/* SUGGESTED PEOPLE */}
<Text style={styles.sectionTitle}>Suggested People</Text>
<ScrollView horizontal showsHorizontalScrollIndicator={false}>
{people.map((item, index) => (
<View key={index} style={styles.card}>
<Image source={{ uri: item.image }} style={styles.cardImage} />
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
<View style={styles.trendingCard}>
<Image
source={{
uri: "https://images.pexels.com/photos/724507/pexels-photo-724507.jpeg",
}}
style={styles.trendingImage}
/>
<Text style={styles.trendingBadge}>Sunset</Text>
</View>

{/* TRY SOMETHING DIFFERENT */}
<Text style={styles.sectionTitle}>Try Something Different</Text>
<View style={styles.tryCard}>
<Image
source={{
uri: "https://images.unsplash.com/photo-1501004318641-b39e6451bec6",
}}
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
</ScrollView>

{/* BOTTOM NAV */}
<View style={styles.bottomNav}>
<TouchableOpacity
onPress={() => router.push("/Home")} // Navigate to Home
style={styles.iconContainer}
>
<Ionicons name="home-outline" size={28} />
</TouchableOpacity>

<TouchableOpacity
onPress={() => router.push("/Explore")} // Navigate to Explore
style={styles.iconContainer}
>
<View style={styles.greenSquare}>
<Ionicons name="compass-outline" size={28} color="black" />
</View>
</TouchableOpacity>

<TouchableOpacity
onPress={() => router.push("/Add")} // Navigate to Add (or any other page)
style={styles.iconContainer}
>
<View style={styles.blackSquare}>
<Ionicons name="add" size={28} color="white" />
</View>
</TouchableOpacity>

<TouchableOpacity
onPress={() => router.push("/Notification")} // Navigate to Notifications
style={styles.iconContainer}
>
<Ionicons name="notifications-outline" size={28} />
</TouchableOpacity>

<TouchableOpacity
onPress={() => router.push("/Profile")} // Navigate to Profile
style={styles.iconContainer}
>
<Ionicons name="person-outline" size={28} />
</TouchableOpacity>
</View>
</View>
);
}

const people = [
{
name: "Alex J",
hobby: "Music, Guitar, Jamming",
image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d",
},
{
name: "Ishø P",
hobby: "Digital Art, Sketching",
image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2",
},
];

const styles = StyleSheet.create({
container: {
flex: 1,
backgroundColor: "#fff",
paddingHorizontal: 16,
paddingTop: 50,
},

header: {
flexDirection: "row",
justifyContent: "space-between",
alignItems: "center",
},

title: {
fontSize: 22,
fontWeight: "bold",
},

filterBtn: {
padding: 8,
},

filterText: {
fontSize: 20,
},

searchInput: {
backgroundColor: "#f2f2f2",
borderRadius: 10,
padding: 12,
marginVertical: 15,
},

sectionTitle: {
fontSize: 18,
fontWeight: "600",
marginVertical: 10,
},

card: {
width: 160,
backgroundColor: "#f9f9f9",
borderRadius: 15,
padding: 10,
marginRight: 12,
},

cardImage: {
height: 100,
borderRadius: 12,
},

name: {
fontWeight: "bold",
marginTop: 5,
},

hobby: {
fontSize: 12,
color: "gray",
},

followBtn: {
backgroundColor: "#d6f5c9",
paddingVertical: 6,
borderRadius: 20,
marginTop: 8,
},

followText: {
textAlign: "center",
fontWeight: "600",
},

trendingCard: {
borderRadius: 15,
overflow: "hidden",
marginBottom: 15,
},

trendingImage: {
height: 200,
width: "100%",
},

trendingBadge: {
position: "absolute",
bottom: 10,
left: 10,
backgroundColor: "#d6f5c9",
paddingHorizontal: 10,
paddingVertical: 5,
borderRadius: 20,
fontWeight: "bold",
},

tryCard: {
flexDirection: "row",
alignItems: "center",
backgroundColor: "#f2f2f2",
borderRadius: 15,
padding: 10,
marginBottom: 80,
},

tryImage: {
width: 70,
height: 70,
borderRadius: 12,
marginRight: 10,
},

tryTitle: {
fontWeight: "bold",
},

trySub: {
color: "gray",
fontSize: 12,
width: 180,
},

addBtn: {
marginLeft: "auto",
backgroundColor: "#d6f5c9",
paddingHorizontal: 14,
paddingVertical: 6,
borderRadius: 10,
},

addText: {
fontSize: 20,
fontWeight: "bold",
},

// BOTTOM NAV STYLE (same as ProfileScreen)
bottomNav: {
position: "absolute",
bottom: 0,
left: 0,
right: 0,
height: 60,
backgroundColor: "#fff",
flexDirection: "row",
justifyContent: "space-around",
alignItems: "center",
borderTopWidth: 1,
borderColor: "#eee",
borderRadius: 20, // Adding rounded corners to match ProfileScreen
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

blackSquare: {
width: 40,
height: 40,
backgroundColor: "black",
borderRadius: 12,
justifyContent: "center",
alignItems: "center",
},
});
