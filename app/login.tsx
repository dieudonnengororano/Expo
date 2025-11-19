import { FontAwesome, Ionicons } from "@expo/vector-icons";
import { Link, useRouter } from "expo-router";
import { getAuth, signInWithEmailAndPassword } from "firebase/auth";
import React, { useEffect, useState } from "react";
import {
  ActivityIndicator,
  Alert,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import app from "../firebaseConfig";

export default function LoginScreen() {
  const router = useRouter();
  const auth = getAuth(app);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [remember, setRemember] = useState(false);
  const [currentTime, setCurrentTime] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  // Optional: Show current time
  useEffect(() => {
    const interval = setInterval(() => {
      const now = new Date();
      setCurrentTime(now.toLocaleTimeString());
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const handleLogin = () => {
    if (!email || !password) {
      Alert.alert("Missing fields", "Please enter email and password.");
      return;
    }

    setLoading(true);
    signInWithEmailAndPassword(auth, email, password)
      .then((userCredential) => {
        Alert.alert("Welcome Back!", `Hello ${userCredential.user.email}!`);
        router.push("/Profile"); // Navigate to home
      })
      .catch((error) => {
        Alert.alert("Login Error", error.message);
      })
      .finally(() => setLoading(false));
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.content}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.time}>{currentTime}</Text>
          <Text style={styles.brand}>BurBest</Text>
          <Text style={styles.title}>Welcome back!</Text>
        </View>

        {/* Email Input */}
        <TextInput
          placeholder="Enter email"
          style={styles.input}
          value={email}
          onChangeText={setEmail}
          autoCapitalize="none"
          keyboardType="email-address"
        />

        {/* Password Input with Eye Toggle */}
        <View style={styles.inputWrapper}>
          <TextInput
            placeholder="Enter password"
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

        {/* Remember me + Forgot password */}
        <View style={styles.row}>
          <TouchableOpacity
            style={styles.rememberBox}
            onPress={() => setRemember(!remember)}
            activeOpacity={0.8}
          >
            <View style={[styles.checkbox, remember && styles.checkboxChecked]}>
              {remember && <Ionicons name="checkmark" size={14} color="white" />}
            </View>
            <Text style={styles.rememberText}>Remember me</Text>
          </TouchableOpacity>

          <TouchableOpacity>
            <Text style={styles.linkSmall}>Forgot password?</Text>
          </TouchableOpacity>
        </View>

        {/* Login Button */}
        {loading ? (
          <ActivityIndicator size="large" color="#0000ff" style={{ marginVertical: 10 }} />
        ) : (
          <TouchableOpacity style={styles.buttonPrimary} onPress={handleLogin}>
            <Text style={styles.buttonText}>Login</Text>
          </TouchableOpacity>
        )}

        {/* Footer - Signup */}
        <View style={styles.footer}>
          <Text>New User?</Text>
          <Link href="/signup" style={styles.linkText}>
            Create account here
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

// Styles (same as your previous design)
const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    padding: 24,
    backgroundColor: "#FFFFFF",
    justifyContent: "space-between",
  },
  content: {
    flexGrow: 1,
  },
  bottomSection: {
    alignItems: "center",
    marginTop: 40,
    marginBottom: 20,
  },
  header: {
    alignItems: "flex-start",
    marginBottom: 20,
  },
  time: { color: "#666", fontSize: 13, marginBottom: 8 },
  brand: { fontSize: 22, fontWeight: "700", color: "black" },
  title: { fontSize: 28, fontWeight: "700", marginVertical: 20 },
  inputWrapper: { position: "relative", marginBottom: 12 },
  eyeIcon: { position: "absolute", right: 14, top: "35%" },
  input: {
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 8,
    paddingHorizontal: 14,
    paddingVertical: 10,
    marginBottom: 12,
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 16,
  },
  rememberBox: { flexDirection: "row", alignItems: "center" },
  checkbox: {
    width: 18,
    height: 18,
    borderWidth: 1,
    borderColor: "#999",
    borderRadius: 4,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#fff",
    marginRight: 6,
  },
  checkboxChecked: { backgroundColor: "#A9E59F", borderColor: "#7BC47F" },
  rememberText: { marginLeft: 0, color: "#444" },
  buttonPrimary: { backgroundColor: "#C6EE87", paddingVertical: 14, borderRadius: 8, marginTop: 6 },
  buttonText: { color: "black", textAlign: "center", fontWeight: "600" },
  footer: { flexDirection: "row", justifyContent: "center", marginTop: 18, marginBottom: 10 },
  linkText: { marginLeft: 6, color: "black", fontWeight: "600" },
  divider: { flexDirection: "row", alignItems: "center", marginVertical: 16 },
  line: { flex: 1, height: 1, backgroundColor: "#ccc" },
  dividerText: { marginHorizontal: 8, color: "#666", fontSize: 14 },
  socialSection: { marginTop: 10, marginBottom: 20 },
  socialButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#fff",
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    paddingVertical: 14,
    marginBottom: 12,
    position: "relative",
  },
  socialLogoLeft: { position: "absolute", left: 16 },
  socialText: { color: "black", fontWeight: "600", textAlign: "center", flex: 1 },
  terms: { textAlign: "center", color: "#666", fontSize: 13, lineHeight: 18 },
  linkSmall: { color: "black", fontWeight: "600" },
});