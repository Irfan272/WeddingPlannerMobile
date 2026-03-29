import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  TouchableOpacity,
  Alert,
  ActivityIndicator,
} from "react-native";
import { COLORS, FONT } from "../config/theme";
import { KeyboardAwareScrollView } from "react-native-keyboard-aware-scroll-view";
import Icon from "react-native-vector-icons/Ionicons";
import { supabase } from "../config/apiconfig";

const Register = ({ navigation }) => {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState(""); // FIX: state terpisah
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false); // FIX: toggle terpisah
  const [loading, setLoading] = useState(false);

  const handleRegister = async () => {
    // Validasi input
    if (!username || !email || !password || !confirmPassword) {
      Alert.alert("Error", "Semua field wajib diisi");
      return;
    }

    if (password !== confirmPassword) {
      Alert.alert("Error", "Password dan konfirmasi password tidak cocok");
      return;
    }

    if (password.length < 6) {
      Alert.alert("Error", "Password minimal 6 karakter");
      return;
    }

    setLoading(true);

    try {
      // Daftar ke Supabase Auth
      const { data, error } = await supabase.auth.signUp({
        email: email.trim(),
        password,
        options: {
          data: {
            username: username.trim(), // Simpan username ke user_metadata
          },
        },
      });

      if (error) {
        Alert.alert("Registrasi Gagal", error.message);
        return;
      }

      if (data.user) {
        // Simpan profil user ke tabel 'profiles' di Supabase
        const { error: profileError } = await supabase.from("profiles").insert([
          {
            id: data.user.id,
            username: username.trim(),
            email: email.trim(),
          },
        ]);

        if (profileError) {
          console.warn("Profile insert error:", profileError.message);
          // Tidak fatal, auth sudah berhasil
        }

        Alert.alert(
          "Registrasi Berhasil",
          "Akun berhasil dibuat! Silakan cek email untuk verifikasi (jika diaktifkan).",
          [
            {
              text: "Login Sekarang",
              onPress: () => navigation.navigate("LoginScreen"),
            },
          ]
        );
      }
    } catch (err) {
      Alert.alert("Error", "Terjadi kesalahan. Coba lagi.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAwareScrollView
      contentContainerStyle={styles.container}
      enableOnAndroid={true}
      keyboardShouldPersistTaps="handled"
    >
      {/* Title */}
      <View style={styles.title}>
        <Text style={styles.titleText}>Welcome To</Text>
        <Text style={styles.titleText}>Wedding Planner</Text>
      </View>

      {/* Subtitle */}
      <View style={styles.desc}>
        <Text style={styles.descText}>Create your account to get started</Text>
      </View>

      {/* Form */}
      <View style={styles.formInput}>
        {/* Username */}
        <Text style={styles.label}>Username</Text>
        <TextInput
          placeholder="Username"
          style={styles.input}
          placeholderTextColor="#999"
          autoCapitalize="none"
          value={username}
          onChangeText={setUsername}
        />

        {/* Email */}
        <Text style={styles.label}>Email</Text>
        <TextInput
          placeholder="Email"
          style={styles.input}
          placeholderTextColor="#999"
          autoCapitalize="none"
          keyboardType="email-address"
          value={email}
          onChangeText={setEmail}
        />

        {/* Password */}
        <Text style={styles.label}>Password</Text>
        <View style={styles.passwordContainer}>
          <TextInput
            placeholder="Password"
            secureTextEntry={!showPassword}
            style={styles.passwordInput}
            placeholderTextColor="#999"
            value={password}
            onChangeText={setPassword}
          />
          <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
            <Icon
              name={showPassword ? "eye-off" : "eye"}
              size={20}
              color={COLORS.indicatorActive}
            />
          </TouchableOpacity>
        </View>

        {/* Confirm Password */}
        <Text style={styles.label}>Confirm Password</Text>
        <View style={styles.passwordContainer}>
          <TextInput
            placeholder="Confirm Password"
            secureTextEntry={!showConfirmPassword} // FIX: gunakan state sendiri
            style={styles.passwordInput}
            placeholderTextColor="#999"
            value={confirmPassword} // FIX: gunakan state sendiri
            onChangeText={setConfirmPassword}
          />
          <TouchableOpacity
            onPress={() => setShowConfirmPassword(!showConfirmPassword)}
          >
            <Icon
              name={showConfirmPassword ? "eye-off" : "eye"}
              size={20}
              color={COLORS.indicatorActive}
            />
          </TouchableOpacity>
        </View>
      </View>

      {/* Register Button */}
      <TouchableOpacity
        style={[styles.button, loading && styles.buttonDisabled]}
        onPress={handleRegister}
        disabled={loading}
      >
        {loading ? (
          <ActivityIndicator color={COLORS.white} />
        ) : (
          <Text style={styles.buttonText}>Register</Text>
        )}
      </TouchableOpacity>

      {/* Login Link */}
      <View style={styles.registerContainer}>
        <Text style={styles.registerText}>Already have an account?</Text>
        <TouchableOpacity onPress={() => navigation.navigate("LoginScreen")}>
          <Text style={styles.registerButton}>Login</Text>
        </TouchableOpacity>
      </View>
    </KeyboardAwareScrollView>
  );
};

export default Register;

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: COLORS.background,
    padding: 25,
    justifyContent: "center",
  },
  title: {
    marginBottom: 10,
  },
  titleText: {
    fontSize: 34,
    fontFamily: FONT.bold,
    color: COLORS.text,
    fontWeight: "bold",
  },
  desc: {
    marginBottom: 30,
  },
  descText: {
    fontSize: 14,
    fontFamily: FONT.regular,
    color: COLORS.text,
  },
  formInput: {
    marginBottom: 10,
  },
  label: {
    marginVertical: 8,
    fontFamily: FONT.semiBold,
    color: COLORS.text,
    fontSize: 14,
  },
  input: {
    backgroundColor: COLORS.white,
    padding: 15,
    borderRadius: 10,
    marginBottom: 15,
    fontFamily: FONT.regular,
    color: COLORS.text,
  },
  passwordContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: COLORS.white,
    borderRadius: 10,
    paddingHorizontal: 15,
    marginBottom: 15,
  },
  passwordInput: {
    flex: 1,
    fontFamily: FONT.regular,
    paddingVertical: 15,
    color: COLORS.text,
  },
  button: {
    backgroundColor: COLORS.indicatorActive,
    padding: 15,
    borderRadius: 10,
    alignItems: "center",
  },
  buttonDisabled: {
    opacity: 0.7,
  },
  buttonText: {
    color: COLORS.white,
    textAlign: "center",
    fontFamily: FONT.semiBold,
    fontSize: 16,
  },
  registerContainer: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    marginTop: 20,
  },
  registerText: {
    fontFamily: FONT.regular,
    color: COLORS.text,
    fontSize: 14,
  },
  registerButton: {
    fontFamily: FONT.semiBold,
    color: COLORS.indicatorActive,
    fontSize: 14,
    marginLeft: 5,
  },
});