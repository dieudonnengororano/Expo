import { Ionicons } from "@expo/vector-icons";
import * as ImagePicker from "expo-image-picker";
import { useRouter } from "expo-router";
import { doc, getDoc, updateDoc } from "firebase/firestore";
import { getDownloadURL, ref, uploadBytes } from "firebase/storage";
import React, { useEffect, useState } from "react";
import {
  ActivityIndicator,
  Alert,
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { auth, db, storage } from "../firebaseConfig";

export default function EditProfileScreen() {
  const router = useRouter();

  const [username, setUsername] = useState("");
  const [fullName, setFullName] = useState("");
  const [bio, setBio] = useState("");
  const [photoURL, setPhotoURL] = useState("");
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);

  // Request media permissions
  useEffect(() => {
    const getPermissions = async () => {
      const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
      if (status !== "granted") {
        Alert.alert(
          "Permission Required",
          "We need permission to access your photos. Please grant permission to continue."
        );
      }
    };
    getPermissions();
  }, []);

  // Fetch user profile from Firestore
  useEffect(() => {
    const fetchProfile = async () => {
      const user = auth.currentUser;
      if (!user) return;

      const docRef = doc(db, "users", user.uid);
      const docSnap = await getDoc(docRef);

      if (docSnap.exists()) {
        const data = docSnap.data();
        setUsername(data.username || "");
        setFullName(data.fullName || "");
        setBio(data.bio || "");
        setPhotoURL(data.photoURL || "");
      }
      setLoading(false);
    };

    fetchProfile();
  }, []);

  // Pick image from device
  const pickImage = async () => {
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (status !== "granted") {
      Alert.alert(
        "Permission Required",
        "We need permission to access your photos. Please grant permission to continue."
      );
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      quality: 0.7,
    });

    if (!result.canceled) {
      const uri = result.assets[0].uri;
      await uploadImage(uri);
    }
  };

  // Upload image to Firebase Storage and update Firestore
  const uploadImage = async (uri: string) => {
    setUploading(true);
    try {
      const user = auth.currentUser;
      if (!user) return;

      const response = await fetch(uri);
      const blob = await response.blob();

      const storageRef = ref(storage, `profilePhotos/${user.uid}.jpg`);
      await uploadBytes(storageRef, blob);

      // Get download URL from Firebase Storage
      const url = await getDownloadURL(storageRef);

      // Update Firestore with proper URL
      const docRef = doc(db, "users", user.uid);
      await updateDoc(docRef, { photoURL: url });

      setPhotoURL(url); // Update state to refresh UI
      return url;
    } catch (err) {
      Alert.alert("Upload error", "Failed to upload image.");
      return null;
    } finally {
      setUploading(false);
    }
  };

  // Save profile edits (without overwriting photoURL)
  const handleSave = async () => {
    if (!username.trim() || !fullName.trim()) {
      Alert.alert("Validation Error", "Username and Full Name cannot be empty.");
      return;
    }

    setLoading(true);
    try {
      const user = auth.currentUser;
      if (!user) return;

      const docRef = doc(db, "users", user.uid);

      await updateDoc(docRef, {
        username,
        fullName,
        bio,
      });

      Alert.alert("Profile Updated!", "Your profile has been saved.");
      router.back();
    } catch (err: any) {
      Alert.alert("Error", err.message);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#000" />
      </View>
    );
  }

  return (
    <View style={{ flex: 1 }}>
      <ScrollView contentContainerStyle={styles.container}>
        {/* Profile Photo */}
        <Text style={styles.label}>Profile Photo</Text>
        <TouchableOpacity
          onPress={pickImage}
          disabled={uploading}
          style={styles.photoCircleLeft}
        >
          {photoURL ? (
            <Image
              source={{ uri: photoURL + "?t=" + new Date().getTime() }}
              style={styles.image}
            />
          ) : (
            <Text style={styles.selectTextInside}>Select Photo</Text>
          )}
        </TouchableOpacity>

        {/* Profile Info */}
        <Text style={styles.label}>Username</Text>
        <TextInput style={styles.input} value={username} onChangeText={setUsername} />

        <Text style={styles.label}>Full Name</Text>
        <TextInput style={styles.input} value={fullName} onChangeText={setFullName} />

        <Text style={styles.label}>Bio</Text>
        <TextInput
          style={[styles.input, { height: 100 }]}
          value={bio}
          onChangeText={setBio}
          multiline
        />

        <TouchableOpacity style={styles.button} onPress={handleSave} disabled={uploading}>
          <Text style={styles.buttonText}>{uploading ? "Uploading..." : "Save Changes"}</Text>
        </TouchableOpacity>
      </ScrollView>

      {/* Bottom Nav */}
      <View style={styles.bottomNav}>
        <TouchableOpacity onPress={() => router.push("/Home")} style={styles.iconContainer}>
          <Ionicons name="home-outline" size={28} />
        </TouchableOpacity>

        <TouchableOpacity onPress={() => router.push("/Explore")} style={styles.iconContainer}>
          <Ionicons name="compass-outline" size={28} color="black" />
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
  container: {
    padding: 20,
  },

  label: {
    fontWeight: "bold",
    marginTop: 15,
  },

  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    padding: 10,
    marginTop: 5,
    width: "100%",
  },

  button: {
    backgroundColor: "#C6EE87",
    padding: 15,
    borderRadius: 8,
    marginTop: 20,
    alignItems: "center",
    width: "100%",
  },

  buttonText: {
    fontWeight: "600",
    color: "#000",
  },

  // Photo circle aligned to left
  photoCircleLeft: {
    width: 120,
    height: 120,
    borderRadius: 60,
    borderWidth: 2,
    borderColor: "#C6EE87",
    justifyContent: "center",
    alignItems: "center",
    overflow: "hidden",
    backgroundColor: "#fff",
    marginVertical: 15,
    alignSelf: "flex-start", // Align left
  },

  image: {
    width: 120,
    height: 120,
    borderRadius: 60,
  },

  selectTextInside: {
    color: "#555",
    fontWeight: "500",
    textAlign: "center",
  },

  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },

  bottomNav: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    height: 70,
    backgroundColor: "#fff",
    flexDirection: "row",
    justifyContent: "space-around",
    alignItems: "center",
    borderTopWidth: 1,
    borderColor: "#eee",
    borderRadius: 20,
  },

  iconContainer: {
    width: 60,
    height: 60,
    justifyContent: "center",
    alignItems: "center",
  },

  blackSquare: {
    width: 40,
    height: 40,
    backgroundColor: "#000",
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 8,
  },
});
