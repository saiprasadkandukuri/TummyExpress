import { View, Text, StyleSheet, TouchableOpacity, Image } from "react-native";
import { useRouter } from "expo-router";

export default function HomeScreen() {
  const router = useRouter();

  return (
    <View style={styles.container}>

      <Image
        source={require("../assets/Gemini_Generated_Image_t6bdfjt6bdfjt6bd_bg_removed.png")}
        style={styles.logo}
        resizeMode="contain"
      />

      <Text style={styles.title}>Welcome to TummyExpress!</Text>

      <Text style={styles.subtitle}>
        Your favorite meals, delivered fast. Ready to order? 🚀
      </Text>

      <TouchableOpacity
        style={[styles.button, styles.primaryButton]}
        onPress={() => router.push("/login")}
      >
        <Text style={styles.buttonText}>Log In to Order →</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.button, styles.secondaryButton]}
        onPress={() => router.push("/signup")}
      >
        <Text style={styles.buttonText}>New User? Sign Up Now →</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {flex: 1,backgroundColor: "#121212",justifyContent: "center",alignItems: "center",padding: 15,},
  logo: {width: "100%",height: 300,marginBottom: 20,},
  title: {fontSize: 28,fontWeight: 'bold',color: '#F0F0F0',marginBottom: 10,},
  subtitle: {fontSize: 18,color: "#B0B0B0",marginBottom: 50,textAlign: "center",},
  button: {width: "90%",paddingVertical: 18,borderRadius: 12,marginTop: 18,elevation: 6,shadowColor: "#000",shadowOpacity: 0.3,shadowRadius: 6,shadowOffset: { width: 0, height: 4 },},
  primaryButton: {backgroundColor: "#FF4500",},
  secondaryButton: {backgroundColor: "#3CB371",},
  buttonText: {color: "#fff",fontSize: 18,fontWeight: "700",textAlign: "center",},
});