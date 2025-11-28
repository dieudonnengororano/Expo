import { Feather, Ionicons, MaterialIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { getAuth, signOut } from 'firebase/auth';
import React, { useState } from 'react';
import { Alert, StyleSheet, Switch, Text, TouchableOpacity, View } from 'react-native';
import app from '../firebaseConfig';

const SettingsScreen = () => {
  const [darkMode, setDarkMode] = useState(false);
  const auth = getAuth(app);
  const router = useRouter();

  const handleLogout = () => {
    signOut(auth)
      .then(() => {
        Alert.alert("Logged out", "You have been successfully logged out.");
        router.replace("/login");
      })
      .catch((error) => {
        Alert.alert("Logout Error", error.message);
      });
  };

  return (
    <View style={styles.container}>

      {/* ===== HEADER ===== */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <Ionicons name="chevron-back" size={26} color="black" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Settings</Text>
        <View style={{ width: 26 }} />
      </View>

      {/* ===== SETTINGS LIST ===== */}
      <TouchableOpacity style={styles.item}>
        <View style={styles.left}>
          <Feather name="user" size={20} color="#555" />
          <Text style={styles.text}>Account</Text>
        </View>
        <Ionicons name="chevron-forward" size={20} color="#aaa" />
      </TouchableOpacity>

      <TouchableOpacity style={styles.item}>
        <View style={styles.left}>
          <Ionicons name="notifications-outline" size={20} color="#555" />
          <Text style={styles.text}>Notifications</Text>
        </View>
        <Ionicons name="chevron-forward" size={20} color="#aaa" />
      </TouchableOpacity>

      <TouchableOpacity style={styles.item}>
        <View style={styles.left}>
          <Feather name="lock" size={20} color="#555" />
          <Text style={styles.text}>Privacy</Text>
        </View>
        <Ionicons name="chevron-forward" size={20} color="#aaa" />
      </TouchableOpacity>

      {/* ===== DARK MODE TOGGLE ===== */}
      <View style={styles.item}>
        <View style={styles.left}>
          <Ionicons name="moon-outline" size={20} color="#555" />
          <Text style={styles.text}>Dark Mode</Text>
        </View>
        <Switch value={darkMode} onValueChange={setDarkMode} />
      </View>

      <TouchableOpacity style={styles.item}>
        <View style={styles.left}>
          <Feather name="help-circle" size={20} color="#555" />
          <Text style={styles.text}>Help & Support</Text>
        </View>
        <Ionicons name="chevron-forward" size={20} color="#aaa" />
      </TouchableOpacity>

      {/* ===== LOGOUT ===== */}
      <TouchableOpacity style={styles.logout} onPress={handleLogout}>
        <MaterialIcons name="logout" size={20} color="red" />
        <Text style={styles.logoutText}>Logout</Text>
      </TouchableOpacity>

      {/* ===== BOTTOM NAV ===== */}
      <View style={styles.bottomNav}>
        <TouchableOpacity onPress={() => router.push("/Home")}>
          <Ionicons name="home-outline" size={24} />
        </TouchableOpacity>

        <TouchableOpacity onPress={() => router.push("/Search")}>
          <Ionicons name="compass-outline" size={24} />
        </TouchableOpacity>

        <TouchableOpacity onPress={() => router.push("/Add")}>
          <View style={styles.blackSquare}>
            <Ionicons name="add" size={28} color="white" />
          </View>
        </TouchableOpacity>

        <TouchableOpacity onPress={() => router.push("/Notification")}>
          <Ionicons name="notifications-outline" size={24} />
        </TouchableOpacity>

        <TouchableOpacity onPress={() => router.push("/Profile")}>
          <Ionicons name="person-outline" size={24} />
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default SettingsScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FAFAFA',
    paddingTop: 50,
  },

  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    marginBottom: 25,
  },

  headerTitle: {
    flex: 1,
    textAlign: 'left',
    fontSize: 20,
    fontWeight: 'bold',
    marginLeft: 10,
  },

  item: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 18,
    paddingHorizontal: 20,
    borderBottomWidth: 1,
    borderColor: '#eee',
  },

  left: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  text: {
    fontSize: 16,
    marginLeft: 15,
  },

  logout: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    marginTop: 25,
  },

  logoutText: {
    color: 'red',
    fontSize: 16,
    marginLeft: 10,
    fontWeight: '600',
  },

  bottomNav: {
    position: 'absolute',
    bottom: 10,
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingVertical: 15,
    borderTopWidth: 1,
    borderColor: '#eee',
    backgroundColor: 'white',
  },

  blackSquare: {
    width: 40,
    height: 40,
    backgroundColor: 'black',
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
