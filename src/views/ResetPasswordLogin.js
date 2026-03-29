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

const ResetPasswordLogin = ({ navigation }) => {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);

  const handleReset = async () => {
    if (!email) {
      Alert.alert("Error", "Masukkan email Anda");
      return;
    }

    setLoading(true);

    try {
      const { error } = await supabase.auth.resetPasswordForEmail(
        email.trim(),
        {
          redirectTo: "weddingplanner://reset-password", // deep link app Anda
        }
      );

      if (error) {
        Alert.alert("Error", error.message);
        return;
      }

      Alert.alert(
        "Email Terkirim",
        "Cek inbox email Anda untuk link reset password.",
        [{ text: "OK", onPress: () => navigation.goBack() }]
      );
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
      {/* Back Button */}
      <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
        <Icon name="arrow-back" size={24} color={COLORS.text} />
      </TouchableOpacity>

      {/* Title */}
      <View style={styles.title}>
        <Text style={styles.titleText}>Reset</Text>
        <Text style={styles.titleText}>Password</Text>
      </View>

      <View style={styles.desc}>
        <Text style={styles.descText}>
          Masukkan email Anda. Kami akan mengirimkan link untuk reset password.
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
      </View>

      {/* Send Button */}
      <TouchableOpacity
        style={[styles.button, loading && styles.buttonDisabled]}
        onPress={handleReset}
        disabled={loading}
      >
        {loading ? (
          <ActivityIndicator color={COLORS.white} />
        ) : (
          <Text style={styles.buttonText}>Kirim Link Reset</Text>
        )}
      </TouchableOpacity>

      {/* Back to Login */}
      <TouchableOpacity
        style={styles.backToLogin}
        onPress={() => navigation.navigate("LoginScreen")}
      >
        <Text style={styles.backToLoginText}>Kembali ke Login</Text>
      </TouchableOpacity>
    </KeyboardAwareScrollView>
  );
};

export default ResetPasswordLogin;

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: COLORS.background,
    padding: 25,
    justifyContent: "center",
  },
  backButton: {
    position: "absolute",
    top: 50,
    left: 25,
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
    lineHeight: 22,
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
  backToLogin: {
    marginTop: 20,
    alignItems: "center",
  },
  backToLoginText: {
    fontFamily: FONT.semiBold,
    color: COLORS.indicatorActive,
    fontSize: 14,
  },
});