// ProfileScreen.tsx
import { useRouter } from 'expo-router';
import React from 'react';
import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import Icon from 'react-native-vector-icons/FontAwesome';

// Firebase imports
import { onAuthStateChanged } from "firebase/auth";
import { doc, getDoc } from "firebase/firestore";
import { auth, db } from "../firebaseConfig";

const ProfileScreen = () => {
  const [activeTab, setActiveTab] = React.useState('grid');
  const [profile, setProfile] = React.useState<any>(null);
  const [loading, setLoading] = React.useState(true);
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

  // Fetch user profile on mount
  React.useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      if (user) {
        const ref = doc(db, "users", user.uid);
        const snap = await getDoc(ref);
        if (snap.exists()) {
          setProfile(snap.data());
        }
      }
      setLoading(false);
    });

    return unsubscribe;
  }, []);

  // Show loading indicator while fetching
  if (loading) {
    return (
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <Text>Loading profile...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {/* HEADER */}
      <View style={styles.header}>
        <View style={styles.row}>
          {/* Left side: Username + Edit Profile */}
          <View style={{ flexDirection: 'row', alignItems: 'center' }}>
            <Text style={styles.username}>{profile?.username}</Text>
            <TouchableOpacity style={styles.button}>
              <Text style={styles.buttonText}>Edit Profile</Text>
            </TouchableOpacity>
          </View>

          {/* Right side: Settings button */}
          <TouchableOpacity 
            style={styles.settingsButton} 
            onPress={() => router.push('/logout')}
          >
            <Icon name="cog" size={26} color="#000" />
          </TouchableOpacity>
        </View>

        {/* PROFILE IMAGE + STATS */}
        <View style={styles.profileRow}>
          <Image source={require('../assets/images/favicon.png')} style={styles.profileImage} />
          <View style={styles.nameAndNumber}>
            <Text style={styles.username}>{profile?.fullName || profile?.username || "Add your name"}</Text>
            <Text style={styles.number}>{profile?.following}</Text>
            <Text style={styles.Following}>Following</Text>
            <Text style={styles.number1}>{profile?.followers}</Text>
            <Text style={styles.Followers}>Followers</Text>
            <Text style={styles.number2}>{profile?.posts}</Text>
            <Text style={styles.Posts}>Posts</Text>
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
              <View style={styles.imageBox}><Image source={require('../assets/images/partial-react-logo.png')} style={styles.image} /></View>
              <View style={styles.imageBox}><Image source={require('../assets/images/partial-react-logo.png')} style={styles.image} /></View>
              <View style={styles.imageBox}><Image source={require('../assets/images/partial-react-logo.png')} style={styles.image} /></View>
            </View>
          </View>
        )}

        {activeTab === 'bookmark' && (
          <View style={styles.imageContainer}>
            <View style={styles.imageRow}>
              <View style={styles.imageBox}><Image source={require('../assets/images/icon.png')} style={styles.image} /></View>
              <View style={styles.imageBox}><Image source={require('../assets/images/splash-icon.png')} style={styles.image} /></View>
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
        <TouchableOpacity style={styles.iconContainer}><Icon name="home" size={32} color="#000" /></TouchableOpacity>
        <TouchableOpacity style={styles.iconContainer}><Icon name="compass" size={32} color="#000" /></TouchableOpacity>
        <TouchableOpacity style={styles.iconContainer}><Icon name="plus-square" size={32} color="#000" /></TouchableOpacity>
        <TouchableOpacity style={styles.iconContainer}><Icon name="bell-o" size={32} color="#000" /></TouchableOpacity>
        <TouchableOpacity style={styles.iconContainer}><View style={styles.greenSquare}><Icon name="user" size={32} color="black" /></View></TouchableOpacity>
      </View>
    </View>
  );
};

export default ProfileScreen;

// Styles remain unchanged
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
  nameAndNumber: {
    marginLeft: 20,
  },
  Following: {
    marginTop: 5,
  },
  number: {
    marginLeft: 0,
  },
  number1: {
    marginLeft: 100,
    marginTop: -46,
  },
  Followers: {
    marginLeft: 80,
    marginTop: 9,
  },
  number2: {
    marginLeft: 175,
    marginTop: -47,
  },
  Posts: {
    marginLeft: 165,
    marginTop: 10,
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
});
