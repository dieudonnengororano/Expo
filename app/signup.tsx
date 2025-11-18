import { FontAwesome, Ionicons } from "@expo/vector-icons";
import { Link, useRouter } from "expo-router";
import { createUserWithEmailAndPassword, getAuth } from "firebase/auth";
import React, { useState } from "react";
import {
    Alert,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from "react-native";
import app from "../firebaseConfig";

export default function SignUpScreen() {
  const router = useRouter();
  const auth = getAuth(app);

  const [email, setEmail] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");

  // Password visibility toggles
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const handleSignUp = () => {
    if (!email || !username || !password || !confirm) {
      Alert.alert("Missing fields", "Please fill all fields.");
      return;
    }
    if (password !== confirm) {
      Alert.alert("Passwords don't match");
      return;
    }

    createUserWithEmailAndPassword(auth, email, password)
      .then(() => {
        Alert.alert("Account created", `Welcome, ${username}!`);
        router.push("/login"); // navigate to login page
      })
      .catch((error) => {
        Alert.alert("Signup failed", error.message);
      });
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.content}>
        <View style={styles.header}>
          <Text style={styles.brand}>BurBest</Text>
          <Text style={styles.title}>Let’s get started!</Text>
        </View>

        {/* Input Fields */}
        <TextInput
          placeholder="Enter email"
          style={styles.input}
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
          autoCapitalize="none"
        />
        <TextInput
          placeholder="Create username"
          style={styles.input}
          value={username}
          onChangeText={setUsername}
        />

        {/* Set Password with eye toggle */}
        <View style={styles.inputWrapper}>
          <TextInput
            placeholder="Set password"
            style={styles.input}
            secureTextEntry={!showPassword}
            value={password}
            onChangeText={setPassword}
          />
          <TouchableOpacity
            style={styles.eyeIcon}
            onPress={() => setShowPassword(!showPassword)}
          >
            <Ionicons
              name={showPassword ? "eye" : "eye-off"}
              size={20}
              color="gray"
            />
          </TouchableOpacity>
        </View>

        {/* Confirm Password with eye toggle */}
        <View style={styles.inputWrapper}>
          <TextInput
            placeholder="Confirm password"
            style={styles.input}
            secureTextEntry={!showConfirm}
            value={confirm}
            onChangeText={setConfirm}
          />
          <TouchableOpacity
            style={styles.eyeIcon}
            onPress={() => setShowConfirm(!showConfirm)}
          >
            <Ionicons
              name={showConfirm ? "eye" : "eye-off"}
              size={20}
              color="gray"
            />
          </TouchableOpacity>
        </View>

        {/* Sign Up Button */}
        <TouchableOpacity style={styles.buttonPrimary} onPress={handleSignUp}>
          <Text style={styles.buttonText}>Sign Up</Text>
        </TouchableOpacity>

        {/* Footer Login */}
        <View style={styles.footer}>
          <Text>Existing User?</Text>
          <Link href="/login" style={styles.linkText}>
            Login here
          </Link>
        </View>

        {/* Divider */}
        <View style={styles.divider}>
          <View style={styles.line} />
          <Text style={styles.dividerText}>Or continue with</Text>
          <View style={styles.line} />
        </View>

        {/* Social Buttons */}
        <View style={styles.socialSection}>
          <TouchableOpacity style={styles.socialButton}>
            <FontAwesome
              name="google"
              size={20}
              color="black"
              style={styles.socialLogoLeft}
            />
            <Text style={styles.socialText}>Continue with Google</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.socialButton}>
            <Ionicons
              name="logo-apple"
              size={20}
              color="black"
              style={styles.socialLogoLeft}
            />
            <Text style={styles.socialText}>Continue with Apple ID</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Terms at bottom */}
      <View style={styles.bottomSection}>
        <Text style={styles.terms}>
          By signing in, you agree to our{" "}
          <Text style={styles.linkSmall}>Terms & Conditions</Text> and{" "}
          <Text style={styles.linkSmall}>Privacy Policy</Text>.
        </Text>
      </View>
    </ScrollView>
  );
}

// Styles remain the same as your previous SignUpScreen
const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    padding: 24,
    backgroundColor: "#fff",
    justifyContent: "space-between",
  },
  content: { flexGrow: 1 },
  bottomSection: { alignItems: "center", marginTop: 40, marginBottom: 20 },
  header: { alignItems: "flex-start", marginBottom: 20 },
  brand: { fontSize: 22, fontWeight: "700", color: "black" },
  title: { fontSize: 28, fontWeight: "700", marginVertical: 20 },
  inputWrapper: { position: "relative", marginBottom: 12 },
  eyeIcon: { position: "absolute", right: 14, top: "35%" },
  input: { borderWidth: 1, borderColor: "#ddd", borderRadius: 8, paddingHorizontal: 14, paddingVertical: 10, marginBottom: 12 },
  buttonPrimary: { backgroundColor: "#C6EE87", paddingVertical: 14, borderRadius: 8, marginTop: 6 },
  buttonText: { color: "black", textAlign: "center", fontWeight: "600" },
  footer: { flexDirection: "row", justifyContent: "center", marginTop: 18, marginBottom: 10 },
  linkText: { marginLeft: 6, color: "black", fontWeight: "600" },
  divider: { flexDirection: "row", alignItems: "center", marginVertical: 16 },
  line: { flex: 1, height: 1, backgroundColor: "#ccc" },
  dividerText: { marginHorizontal: 8, color: "#666", fontSize: 14 },
  socialSection: { marginTop: 10, marginBottom: 20 },
  socialButton: { flexDirection: "row", alignItems: "center", justifyContent: "center", backgroundColor: "#fff", borderWidth: 1, borderColor: "#ccc", borderRadius: 8, paddingVertical: 14, marginBottom: 12, position: "relative" },
  socialLogoLeft: { position: "absolute", left: 16 },
  socialText: { color: "black", fontWeight: "600", textAlign: "center", flex: 1 },
  terms: { textAlign: "center", color: "#666", fontSize: 13, lineHeight: 18 },
  linkSmall: { color: "black", fontWeight: "600" },
});
