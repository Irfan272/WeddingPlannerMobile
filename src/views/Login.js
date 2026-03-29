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
import CheckBox from "@react-native-community/checkbox";
import { KeyboardAwareScrollView } from "react-native-keyboard-aware-scroll-view";
import AsyncStorage from "@react-native-async-storage/async-storage";
import Icon from "react-native-vector-icons/Ionicons";
import { supabase } from "../config/apiconfig";

const Login = ({ navigation, setIsLogin }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [remember, setRemember] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    if (!email || !password) {
      Alert.alert("Error", "Email dan password wajib diisi");
      return;
    }

    setLoading(true);

    try {
      const { data, error } = await supabase.auth.signInWithPassword({
        email: email.trim(),
        password,
      });

      if (error) {
        Alert.alert("Login Gagal", error.message);
        return;
      }

      if (data.session) {
        if (remember) {
          await AsyncStorage.setItem("rememberedEmail", email.trim());
        } else {
          await AsyncStorage.removeItem("rememberedEmail");
        }

        // Simpan session user
        await AsyncStorage.setItem("userSession", JSON.stringify(data.session));
        setIsLogin(true);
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
        <Text style={styles.descText}>
          Enter valid email & password to continue
        </Text>
      </View>

      {/* Form */}
      <View style={styles.formInput}>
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
      </View>

      {/* Remember Me & Forgot Password */}
      <View style={styles.row}>
        <View style={styles.rememberContainer}>
          <CheckBox
            value={remember}
            onValueChange={setRemember}
            tintColors={{
              true: COLORS.indicatorActive,
              false: "#999",
            }}
          />
          <Text style={styles.rememberText}>Remember Me</Text>
        </View>

        <TouchableOpacity
          onPress={() => navigation.navigate("ResetPasswordLogin")}
        >
          <Text style={styles.forgotText}>Forgot Password?</Text>
        </TouchableOpacity>
      </View>

      {/* Login Button */}
      <TouchableOpacity
        style={[styles.button, loading && styles.buttonDisabled]}
        onPress={handleLogin}
        disabled={loading}
      >
        {loading ? (
          <ActivityIndicator color={COLORS.white} />
        ) : (
          <Text style={styles.buttonText}>Login</Text>
        )}
      </TouchableOpacity>

      {/* Register Link */}
      <View style={styles.registerContainer}>
        <Text style={styles.registerText}>Don't have an account?</Text>
        <TouchableOpacity onPress={() => navigation.navigate("RegisterScreen")}>
          <Text style={styles.registerButton}>Register</Text>
        </TouchableOpacity>
      </View>
    </KeyboardAwareScrollView>
  );
};

export default Login;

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
    marginBottom: 5,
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
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 20,
  },
  rememberContainer: {
    flexDirection: "row",
    alignItems: "center",
  },
  rememberText: {
    fontFamily: FONT.regular,
    color: COLORS.text,
    fontSize: 14,
  },
  forgotText: {
    fontFamily: FONT.semiBold,
    color: COLORS.indicatorActive,
    fontSize: 14,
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