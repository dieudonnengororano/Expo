import { Link, useRouter } from "expo-router";
import { createUserWithEmailAndPassword, getAuth } from "firebase/auth";
import { doc, setDoc } from "firebase/firestore";
import { db } from "../firebaseConfig";

import React, { useState } from "react";
import {
  ActivityIndicator,
  Alert,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity
} from "react-native";

export default function SignUpScreen() {
  const router = useRouter();
  const auth = getAuth();

  const [email, setEmail] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSignUp = () => {
    if (!email || !username || !password || !confirm) {
      Alert.alert("Missing fields", "Please fill all fields.");
      return;
    }

    if (password !== confirm) {
      Alert.alert("Passwords don't match");
      return;
    }

    setLoading(true);

    createUserWithEmailAndPassword(auth, email, password)
      .then(async (userCredential) => {
        const user = userCredential.user;

        // Save new user in Firestore
        await setDoc(doc(db, "users", user.uid), {
          username,
          email,
          fullName: "",
          bio: "",
          followers: 0,
          following: 0,
          posts: 0,
          photoURL: "",
          createdAt: new Date(),
        });

        Alert.alert("Account created!", `Welcome, ${username}!`);
        router.push("/login");
      })
      .catch((error) => {
        Alert.alert("Signup Error", error.message);
      })
      .finally(() => setLoading(false));
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Sign Up</Text>

      <TextInput
        placeholder="Email"
        style={styles.input}
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
      />
      <TextInput
        placeholder="Username"
        style={styles.input}
        value={username}
        onChangeText={setUsername}
      />
      <TextInput
        placeholder="Password"
        style={styles.input}
        secureTextEntry
        value={password}
        onChangeText={setPassword}
      />
      <TextInput
        placeholder="Confirm Password"
        style={styles.input}
        secureTextEntry
        value={confirm}
        onChangeText={setConfirm}
      />

      {loading ? (
        <ActivityIndicator size="large" color="#000" />
      ) : (
        <TouchableOpacity style={styles.button} onPress={handleSignUp}>
          <Text style={styles.buttonText}>Sign Up</Text>
        </TouchableOpacity>
      )}

      <Link href="/login">
        <Text style={{ marginTop: 20, textAlign: "center" }}>
          Already have an account? Login
        </Text>
      </Link>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flexGrow: 1, padding: 24, backgroundColor: "#fff", justifyContent: "center" },
  title: { fontSize: 28, fontWeight: "bold", marginBottom: 24, textAlign: "center" },
  input: { borderWidth: 1, borderColor: "#ccc", padding: 12, marginBottom: 12, borderRadius: 8 },
  button: { backgroundColor: "#C6EE87", padding: 14, borderRadius: 8, marginTop: 10 },
  buttonText: { textAlign: "center", fontWeight: "600", color: "#000" },
});
