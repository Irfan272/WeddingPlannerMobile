import React, { useEffect, useState } from "react";
import { View, ActivityIndicator, StyleSheet } from "react-native";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { COLORS } from "../config/theme";
import { supabase } from "../config/apiconfig";

import LandingPage from "../views/LandingPage";
import Login from "../views/Login";
import Register from "../views/Register";
import ResetPasswordLogin from "../views/ResetPasswordLogin";
import Dashboard from "../views/tabScreen/HomeNavigation/Dashboard";

const Stack = createNativeStackNavigator();

const AppNavigator = () => {
  const [isLogin, setIsLogin] = useState(false);
  const [onboardingDone, setOnboardingDone] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const initialize = async () => {
      // Cek onboarding & session secara bersamaan
      const [onboarding, { data: { session } }] = await Promise.all([
        AsyncStorage.getItem("onboardingDone"),
        supabase.auth.getSession(),
      ]);

      setOnboardingDone(onboarding === "true");
      setIsLogin(!!session);
      setLoading(false);
    };

    initialize();

    // Listen perubahan auth (login / logout)
    const { data: authListener } = supabase.auth.onAuthStateChange(
      (_event, session) => {
        setIsLogin(!!session);
      }
    );

    return () => {
      authListener.subscription.unsubscribe();
    };
  }, []);

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={COLORS.indicatorActive} />
      </View>
    );
  }

  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        {isLogin ? (
          // ── Sudah login → Dashboard ──────────────────────
          <Stack.Screen name="Dashboard">
            {(props) => <Dashboard {...props} setIsLogin={setIsLogin} />}
          </Stack.Screen>
        ) : onboardingDone ? (
          // ── Onboarding sudah, belum login → langsung Login ──
          <>
            <Stack.Screen name="LoginScreen">
              {(props) => <Login {...props} setIsLogin={setIsLogin} />}
            </Stack.Screen>
            <Stack.Screen name="RegisterScreen" component={Register} />
            <Stack.Screen
              name="ResetPasswordLogin"
              component={ResetPasswordLogin}
            />
          </>
        ) : (
          // ── Install pertama kali → tampilkan LandingPage ──
          <>
            <Stack.Screen name="LandingScreen" component={LandingPage} />
            <Stack.Screen name="LoginScreen">
              {(props) => <Login {...props} setIsLogin={setIsLogin} />}
            </Stack.Screen>
            <Stack.Screen name="RegisterScreen" component={Register} />
            <Stack.Screen
              name="ResetPasswordLogin"
              component={ResetPasswordLogin}
            />
          </>
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default AppNavigator;

const styles = StyleSheet.create({
  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: COLORS.background,
  },
});