import React from "react";
import {View, Text, TouchableOpacity, StyleSheet} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";

const Dashboard = ({setIsLogin}) => {
    const handleLogout = async () => {
        await AsyncStorage.removeItem("user");
        setIsLogin(false);
    }

    return(
        <View style={StyleSheet.container}>
            <Text style={StyleSheet.text}> Welcome to Dashboard</Text>
         <TouchableOpacity style={styles.button} onPress={handleLogout}>
        <Text style={styles.buttonText}>Logout</Text>
      </TouchableOpacity>
        </View>
        
    )
}

export default Dashboard;

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center" },
  text: { fontSize: 20, marginBottom: 20 },
  button: {
    backgroundColor: "red",
    padding: 15,
    borderRadius: 10,
  },
  buttonText: { color: "#fff" },
});