

// app/Add.tsx
import * as ImagePicker from "expo-image-picker";
import { getAuth } from "firebase/auth"; // Import Firebase Authentication
import { addDoc, collection, doc, getDoc } from "firebase/firestore";
import React, { useEffect, useState } from "react";
import {
    Alert,
    Image,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from "react-native";
import { db } from "../firebaseConfig";

export default function Add() {
  const [caption, setCaption] = useState("");
  const [image, setImage] = useState("");
  const [category, setCategory] = useState("");
  const [username, setUsername] = useState(""); // Dynamically set the username

  // ---- FETCH LOGGED-IN USER'S CUSTOM USERNAME ----
  useEffect(() => {
    const auth = getAuth();
    const user = auth.currentUser; // Get the current logged-in user

    if (user) {
      const uid = user.uid; // Get the user's UID
      const userDocRef = doc(db, "users", uid); // Reference to the user's document in Firestore

      // Fetch the custom username from Firestore
      getDoc(userDocRef)
        .then((docSnap) => {
          if (docSnap.exists()) {
            // If the user document exists, fetch the username field
            setUsername(docSnap.data().username || "@guest"); // Set username or fallback to @guest
          } else {
            setUsername("@guest"); // Fallback in case the user document doesn't exist
          }
        })
        .catch((error) => {
          console.error("Error fetching user data:", error);
          setUsername("@guest"); // Fallback if there's an error fetching the username
        });
    }
  }, []); // Empty dependency array to only run once after the component mounts

  // ---- PICK IMAGE FUNCTION ----
  const pickImage = async () => {
    const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();

    if (!permission.granted) {
      Alert.alert("Permission Needed", "Please allow access to your photos.");
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      allowsEditing: true,
      aspect: [4, 4],
      quality: 1,
    });

    if (!result.canceled) {
      setImage(result.assets[0].uri);
    }
  };

  // ---- ADD POST TO FIRESTORE ----
  const handlePost = async () => {
    if (!caption || !image || !category || !username) {
      Alert.alert("Missing Fields", "Please fill all fields and pick an image.");
      return;
    }

    try {
      await addDoc(collection(db, "posts"), {
        caption,
        image,
        category,
        username,  // Use the dynamically fetched username
        likes: 0,
        comments: 0,
        createdAt: Date.now(),
      });

      Alert.alert("Success", "Post uploaded!");

      setCaption("");
      setImage("");
      setCategory("");
    } catch (error) {
      console.log(error);
      Alert.alert("Error", "Could not upload post.");
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Create a New Post</Text>

      {/* SELECT IMAGE BUTTON */}
      <TouchableOpacity style={styles.imagePickBtn} onPress={pickImage}>
        <Text style={styles.imagePickText}>Pick Image</Text>
      </TouchableOpacity>

      {/* IMAGE PREVIEW */}
      {image ? (
        <Image source={{ uri: image }} style={styles.previewImage} />
      ) : null}

      {/* CAPTION */}
      <TextInput
        style={styles.input}
        placeholder="Caption"
        value={caption}
        onChangeText={setCaption}
      />

      {/* CATEGORY */}
      <TextInput
        style={styles.input}
        placeholder="Category (Team, Screen, Computer)"
        value={category}
        onChangeText={setCategory}
      />

      {/* UPLOAD BUTTON */}
      <TouchableOpacity style={styles.button} onPress={handlePost}>
        <Text style={styles.buttonText}>Upload Post</Text>
      </TouchableOpacity>
    </View>
  );
}

// ---- STYLES ----
const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: "white",
  },

  title: {
    fontSize: 26,
    fontWeight: "bold",
    marginBottom: 25,
  },

  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 10,
    padding: 12,
    marginBottom: 15,
    width: "100%",
  },

  imagePickBtn: {
    backgroundColor: "#7B3FE4",
    padding: 12,
    borderRadius: 10,
    alignItems: "center",
    marginBottom: 15,
  },

  imagePickText: {
    color: "white",
    fontSize: 16,
    fontWeight: "500",
  },

  previewImage: {
    width: "100%",
    height: 220,
    borderRadius: 10,
    marginBottom: 15,
  },

  button: {
    backgroundColor: "black",
    padding: 14,
    borderRadius: 10,
    alignItems: "center",
    marginTop: 10,
  },

  buttonText: {
    color: "white",
    fontSize: 16,
    fontWeight: "bold",
  },
});

