// ProfileScreen.tsx
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React from 'react';
import { Image, Modal, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import Icon from 'react-native-vector-icons/FontAwesome';

// Firebase imports
import { onAuthStateChanged } from "firebase/auth";
import { doc, onSnapshot } from "firebase/firestore";
import { auth, db } from "../firebaseConfig";

const ProfileScreen = () => {
  const [activeTab, setActiveTab] = React.useState('grid');
  const [profile, setProfile] = React.useState<any>(null);
  const [loading, setLoading] = React.useState(true);
  const [selectedImage, setSelectedImage] = React.useState<string | null>(null);
  const router = useRouter();

  const hobbies = [
    "Dancing", "Baking", "Pottery",
    "Skateboarding", "Photography",
    "Indoor climbing", "Coding",
    "Reading", "Astronomy"
  ];

  const hobbyRows = [
    hobbies.slice(0, 3),
    hobbies.slice(3, 5),
    hobbies.slice(5, 7),
    hobbies.slice(7, 10),
  ];

  // Fetch user profile in real-time
  React.useEffect(() => {
    const unsubscribeAuth = onAuthStateChanged(auth, (user) => {
      if (user) {
        const docRef = doc(db, "users", user.uid);
        const unsubscribeSnapshot = onSnapshot(docRef, (docSnap) => {
          if (docSnap.exists()) {
            setProfile(docSnap.data());
          }
          setLoading(false);
        });

        return () => unsubscribeSnapshot();
      } else {
        setLoading(false);
      }
    });

    return () => unsubscribeAuth();
  }, []);

  if (loading) {
    return (
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <Text>Loading profile...</Text>
      </View>
    );
  }

  const renderImage = (uri: string) => (
    <TouchableOpacity key={uri} onPress={() => setSelectedImage(uri)} style={styles.imageBox}>
      <Image source={{ uri }} style={styles.image} />
    </TouchableOpacity>
  );

  const gridImages = [
    "https://images.unsplash.com/photo-1517649763962-0c623066013b?auto=format&fit=crop&w=500&q=80",
    "https://c.pxhere.com/photos/81/7b/mountain_biking_cycling_mountain_bike_bike_sport_biking_exercise_cyclist-570039.jpg!d",
    "https://images.unsplash.com/photo-1508780709619-79562169bc64?auto=format&fit=crop&w=500&q=80"
  ];

  return (
    <View style={styles.container}>
      {/* HEADER */}
      <View style={styles.header}>
        <View style={styles.row}>
          <View style={{ flexDirection: 'row', alignItems: 'center' }}>
            <Text style={styles.username}>{profile?.username}</Text>
            <TouchableOpacity
              style={styles.button}
              onPress={() => router.push("/EditProfile")}
            >
              <Text style={styles.buttonText}>Edit Profile</Text>
            </TouchableOpacity>
          </View>

          <TouchableOpacity
            style={styles.settingsButton}
            onPress={() => router.push('/logout')}
          >
            <Icon name="cog" size={26} color="#000" />
          </TouchableOpacity>
        </View>

        {/* PROFILE IMAGE + STATS */}
        <View style={styles.profileRow}>
          <Image
            source={profile?.photoURL ? { uri: profile.photoURL } : require('../assets/images/favicon.png')}
            style={styles.profileImage}
          />
          <View style={{ marginLeft: 20, flex: 1 }}>
            <Text style={styles.username}>{profile?.fullName || profile?.username || "Add your name"}</Text>

            <View style={styles.statsRow}>
              <View style={styles.statItem}>
                <Text style={styles.number}>{profile?.following || 0}</Text>
                <Text style={styles.statLabel}>Following</Text>
              </View>
              <View style={styles.statItem}>
                <Text style={styles.number}>{profile?.followers || 0}</Text>
                <Text style={styles.statLabel}>Followers</Text>
              </View>
              <View style={styles.statItem}>
                <Text style={styles.number}>{profile?.posts || 0}</Text>
                <Text style={styles.statLabel}>Posts</Text>
              </View>
            </View>
          </View>
        </View>

        {/* BIO */}
        <View style={styles.passionateContainer}>
          <Text style={styles.passionateText}>
            {profile?.bio || "No bio yet"}
          </Text>
        </View>

        {/* PROFILE TABS */}
        <View style={styles.profileTabs}>
          <TouchableOpacity onPress={() => setActiveTab('grid')} style={styles.tabContainer}>
            <Icon name="th-large" size={32} color={activeTab === 'grid' ? '#000' : '#888'} />
            {activeTab === 'grid' && <View style={styles.activeLine} />}
          </TouchableOpacity>

          <TouchableOpacity onPress={() => setActiveTab('bookmark')} style={styles.tabContainer}>
            <Icon name="bookmark-o" size={32} color={activeTab === 'bookmark' ? '#000' : '#888'} />
            {activeTab === 'bookmark' && <View style={styles.activeLine} />}
          </TouchableOpacity>

          <TouchableOpacity onPress={() => setActiveTab('puzzle')} style={styles.tabContainer}>
            <Icon name="puzzle-piece" size={32} color={activeTab === 'puzzle' ? '#000' : '#888'} />
            {activeTab === 'puzzle' && <View style={styles.activeLine} />}
          </TouchableOpacity>
        </View>

        {/* TAB CONTENT */}
        {activeTab === 'grid' && (
          <View style={styles.imageContainer}>
            <View style={styles.imageRow}>
              {gridImages.map(renderImage)}
            </View>
          </View>
        )}

        {activeTab === 'bookmark' && (
          <View style={styles.imageContainer}>
            <View style={styles.imageRow}>
              {gridImages.map(renderImage)}
            </View>
          </View>
        )}

        {activeTab === 'puzzle' && (
          <View style={styles.wordsContainer}>
            {hobbyRows.map((row, rowIndex) => (
              <View key={rowIndex} style={styles.wordsRow}>
                {row.map((word, idx) => (
                  <View key={idx} style={styles.wordBox}>
                    <Text style={styles.wordText}>{word}</Text>
                  </View>
                ))}
              </View>
            ))}
          </View>
        )}

      </View>

      {/* FOOTER */}
      <View style={styles.footer}>

        <TouchableOpacity onPress={() => router.push("/Home")} style={styles.iconContainer}>
          <Ionicons name="home-outline" size={28} />
        </TouchableOpacity>

        <TouchableOpacity onPress={() => router.push("/Explore")} style={styles.iconContainer}>
          <Ionicons name="compass-outline" size={28} />
        </TouchableOpacity>

        <TouchableOpacity style={styles.iconContainer}>
          <View style={styles.blackSquare}>
            <Ionicons name="add" size={28} color="white" />
          </View>
        </TouchableOpacity>

        <TouchableOpacity onPress={() => router.push("/Notification")} style={styles.iconContainer}>
          <Ionicons name="notifications-outline" size={28} />
        </TouchableOpacity>

        <TouchableOpacity style={styles.iconContainer}>
          <View style={styles.greenSquare}>
            <Ionicons name="person-outline" size={28} />
          </View>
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
          <TouchableOpacity style={styles.modalClose} onPress={() => setSelectedImage(null)}>
            <Text style={{ fontSize: 28, color: '#fff' }}>✕</Text>
          </TouchableOpacity>
          <Image source={{ uri: selectedImage! }} style={styles.modalImage} />
        </View>
      </Modal>
    </View>
  );
};

export default ProfileScreen;


// --- STYLES ---
const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 40,
    paddingHorizontal: 20,
  },

  header: {
    flex: 1,
  },

  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 20,
  },

  username: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#000',
  },

  button: {
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
    backgroundColor: '#C7EE86',
    marginLeft: 10,
  },

  buttonText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#000',
  },

  settingsButton: {
    padding: 8,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },

  profileRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 20,
  },

  profileImage: {
    width: 100,
    height: 100,
    borderRadius: 50,
    borderWidth: 2,
    borderColor: '#ddd',
  },

  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 10,
  },

  statItem: {
    alignItems: 'center',
    flex: 1,
  },

  statLabel: {
    fontSize: 14,
    color: '#555',
    marginTop: 2,
  },

  number: {
    fontSize: 16,
    fontWeight: 'bold',
    textAlign: 'center',
  },

  passionateContainer: {
    marginTop: 30,
  },

  passionateText: {
    fontSize: 16,
    fontStyle: 'italic',
    color: 'black',
  },

  profileTabs: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 20,
    paddingHorizontal: 20,
  },

  tabContainer: {
    alignItems: 'center',
    flex: 1,
  },

  activeLine: {
    height: 2,
    backgroundColor: '#000',
    width: '100%',
    marginTop: 5,
    borderRadius: 1,
  },

  imageContainer: {
    marginTop: 20,
  },

  imageRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 10,
  },

  imageBox: {
    width: '32%',
    height: 100,
    borderRadius: 10,
    overflow: 'hidden',
    backgroundColor: '#eee',
  },

  image: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },

  wordsContainer: {
    marginTop: 20,
  },

  wordsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 10,
  },

  wordBox: {
    flex: 1,
    backgroundColor: '#C6EE87',
    marginHorizontal: 5,
    paddingVertical: 10,
    borderRadius: 5,
    alignItems: 'center',
  },

  wordText: {
    color: 'black',
    fontWeight: 'bold',
    fontSize: 14,
    textAlign: 'center',
  },

  footer: {
    flexDirection: 'row',
    justifyContent: 'space-evenly',
    paddingVertical: 15,
    borderTopWidth: 1,
    borderColor: '#ddd',
    backgroundColor: '#fff',
    borderRadius: 20,
  },

  iconContainer: {
    width: 60,
    height: 60,
    justifyContent: 'center',
    alignItems: 'center',
  },

  greenSquare: {
    width: 40,
    height: 40,
    backgroundColor: '#4CAF50',
    borderRadius: 5,
    justifyContent: 'center',
    alignItems: 'center',
  },

  blackSquare: {
    width: 40,
    height: 40,
    backgroundColor: 'black',
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },

  // --- MODAL STYLES ---
  modalContainer: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.95)',
    justifyContent: 'center',
    alignItems: 'center',
  },

  modalImage: {
    width: '100%',
    height: '80%',
    resizeMode: 'contain',
  },

  modalClose: {
    position: 'absolute',
    top: 50,
    right: 20,
    zIndex: 10,
  },
});
