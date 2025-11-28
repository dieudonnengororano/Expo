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

  // Fetch user profile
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
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      quality: 0.7,
    });

    if (!result.canceled) {
      const uri = result.assets[0].uri;
      const url = await uploadImage(uri);
      if (url) setPhotoURL(url);
    }
  };

  // Upload to Firebase Storage
  const uploadImage = async (uri: string) => {
    setUploading(true);
    try {
      const user = auth.currentUser;
      if (!user) return null;

      const response = await fetch(uri);
      const blob = await response.blob();

      // Storage reference path: profilePhotos/{userId}.jpg
      const storageRef = ref(storage, `profilePhotos/${user.uid}.jpg`);
      await uploadBytes(storageRef, blob);

      const url = await getDownloadURL(storageRef);

      // Update Firestore immediately to propagate the image everywhere
      const docRef = doc(db, "users", user.uid);
      await updateDoc(docRef, { photoURL: url });

      return url;
    } catch (err) {
      Alert.alert("Upload error", "Failed to upload image.");
      return null;
    } finally {
      setUploading(false);
    }
  };

  // Save profile edits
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
        photoURL,
      });

      Alert.alert("Profile Updated!", "Your profile has been saved.");
      router.back();
    } catch (err: any) {
      Alert.alert("Error", err.message);
    }
    setLoading(false);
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
        <TouchableOpacity onPress={pickImage}>
          {photoURL ? (
            <Image
              source={{ uri: photoURL + "?t=" + new Date().getTime() }}
              style={styles.image}
            />
          ) : (
            <View style={styles.imagePlaceholder}>
              <Text>Select Photo</Text>
            </View>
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

        <TouchableOpacity
          style={styles.button}
          onPress={handleSave}
          disabled={uploading}
        >
          <Text style={styles.buttonText}>
            {uploading ? "Uploading..." : "Save Changes"}
          </Text>
        </TouchableOpacity>
      </ScrollView>

      {/* Bottom Nav */}
      <View style={styles.bottomNav}>
        <TouchableOpacity onPress={() => router.push("/Home")}>
          <Ionicons name="home-outline" size={28} />
        </TouchableOpacity>

        <TouchableOpacity onPress={() => router.push("/Notification")}>
          <Ionicons name="notifications-outline" size={28} />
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
  },

  button: {
    backgroundColor: "#C6EE87",
    padding: 15,
    borderRadius: 8,
    marginTop: 20,
    alignItems: "center",
  },

  buttonText: {
    fontWeight: "600",
    color: "#000",
  },

  image: {
    width: 100,
    height: 100,
    borderRadius: 50,
    marginTop: 10,
  },

  imagePlaceholder: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: "#eee",
    justifyContent: "center",
    alignItems: "center",
    marginTop: 10,
  },

  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },

  bottomNav: {
    height: 70,
    borderTopWidth: 1,
    borderColor: "#eee",
    flexDirection: "row",
    justifyContent: "space-around",
    alignItems: "center",
    backgroundColor: "#fff",
  },
});
