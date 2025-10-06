
import React, { useState, useEffect, useContext } from "react";
import {View,Text,TouchableOpacity,StyleSheet,Platform,TextInput,ActivityIndicator,ScrollView,Modal,} from "react-native";
import * as Location from "expo-location";
import * as Notifications from "expo-notifications";
import * as Device from "expo-device";
import Constants from "expo-constants";
import { CartContext } from "../CartContext";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: true,
    shouldSetBadge: false,
  }),
});

export default function CheckoutScreen() {
  const { getTotal } = useContext(CartContext);
  const router = useRouter(); // ✅ navigation hook

  const [location, setLocation] = useState<{ latitude: number; longitude: number } | null>(null);
  const [loadingLocation, setLoadingLocation] = useState(true);
  const [paymentMethod, setPaymentMethod] = useState<"Credit Card" | "Debit Card" | "UPI" | "COD" | null>(null);
  const [expoPushToken, setExpoPushToken] = useState<string | null>(null);

  const [cardNumber, setCardNumber] = useState("");
  const [expiry, setExpiry] = useState("");
  const [cvv, setCvv] = useState("");
  const [upiId, setUpiId] = useState("");
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    requestLocationPermission();
    registerForPushNotificationsAsync().then((token) => {
      if (token) setExpoPushToken(token);
    });
  }, []);

  const requestLocationPermission = async () => {
    setLoadingLocation(true);
    const { status } = await Location.requestForegroundPermissionsAsync();
    if (status === "granted") {
      const loc = await Location.getCurrentPositionAsync({});
      setLocation({
        latitude: loc.coords.latitude,
        longitude: loc.coords.longitude,
      });
    }
    setLoadingLocation(false);
  };

  async function registerForPushNotificationsAsync() {
    let token;
    if (Platform.OS === "android") {
      await Notifications.setNotificationChannelAsync("default", {
        name: "default",
        importance: Notifications.AndroidImportance.MAX,
      });
    }
    if (Device.isDevice) {
      const { status: existingStatus } = await Notifications.getPermissionsAsync();
      let finalStatus = existingStatus;
      if (existingStatus !== "granted") {
        const { status } = await Notifications.requestPermissionsAsync();
        finalStatus = status;
      }
      if (finalStatus !== "granted") return;
      try {
        const projectId =
          Constants?.expoConfig?.extra?.eas?.projectId ?? Constants?.easConfig?.projectId;
        token = (await Notifications.getExpoPushTokenAsync({ projectId })).data;
      } catch (e) {
        console.log("Push token error:", e);
      }
    }
    return token;
  }

  const sendNotification = async () => {
    await Notifications.scheduleNotificationAsync({
      content: {
        title: "✅ Order Confirmed!",
        body: `Payment: ${paymentMethod}\nTotal: ₹${getTotal()}`,
      },
      trigger: { seconds: 2 },
    });
  };

  const handleCheckout = () => {
    if (!paymentMethod) return;
    if ((paymentMethod === "Credit Card" || paymentMethod === "Debit Card") && (!cardNumber || !expiry || !cvv)) return;
    if (paymentMethod === "UPI" && !upiId) return;

    sendNotification();
    setShowModal(true);
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Checkout</Text>

      {/* Location */}
      <Text style={styles.label}>Delivery Location:</Text>
      {loadingLocation ? (
        <ActivityIndicator size="large" color="#ff6347" style={{ marginVertical: 10 }} />
      ) : (
        <Text style={styles.info}>
          {location
            ? `Latitude: ${location.latitude.toFixed(5)}, Longitude: ${location.longitude.toFixed(5)}`
            : "Location not available"}
        </Text>
      )}

      {/* Payment Options */}
      <Text style={styles.label}>Select Payment Method:</Text>

      {/* Credit Card */}
      <View>
        <TouchableOpacity
          style={[styles.paymentButton, paymentMethod === "Credit Card" && styles.selectedPayment]}
          onPress={() => setPaymentMethod("Credit Card")}
        >
          <Text style={styles.paymentText}>Credit Card</Text>
        </TouchableOpacity>
        {paymentMethod === "Credit Card" && (
          <View style={styles.paymentForm}>
            <TextInput style={styles.input} placeholder="Card Number" placeholderTextColor="#aaa" keyboardType="numeric" value={cardNumber} onChangeText={setCardNumber} />
            <TextInput style={styles.input} placeholder="Expiry (MM/YY)" placeholderTextColor="#aaa" value={expiry} onChangeText={setExpiry} />
            <TextInput style={styles.input} placeholder="CVV" placeholderTextColor="#aaa" keyboardType="numeric" secureTextEntry value={cvv} onChangeText={setCvv} />
          </View>
        )}
      </View>

      {/* Debit Card */}
      <View>
        <TouchableOpacity
          style={[styles.paymentButton, paymentMethod === "Debit Card" && styles.selectedPayment]}
          onPress={() => setPaymentMethod("Debit Card")}
        >
          <Text style={styles.paymentText}>Debit Card</Text>
        </TouchableOpacity>
        {paymentMethod === "Debit Card" && (
          <View style={styles.paymentForm}>
            <TextInput style={styles.input} placeholder="Card Number" placeholderTextColor="#aaa" keyboardType="numeric" value={cardNumber} onChangeText={setCardNumber} />
            <TextInput style={styles.input} placeholder="Expiry (MM/YY)" placeholderTextColor="#aaa" value={expiry} onChangeText={setExpiry} />
            <TextInput style={styles.input} placeholder="CVV" placeholderTextColor="#aaa" keyboardType="numeric" secureTextEntry value={cvv} onChangeText={setCvv} />
          </View>
        )}
      </View>

      {/* UPI */}
      <View>
        <TouchableOpacity
          style={[styles.paymentButton, paymentMethod === "UPI" && styles.selectedPayment]}
          onPress={() => setPaymentMethod("UPI")}
        >
          <Text style={styles.paymentText}>UPI</Text>
        </TouchableOpacity>
        {paymentMethod === "UPI" && (
          <TextInput style={styles.input} placeholder="Enter UPI ID" placeholderTextColor="#aaa" value={upiId} onChangeText={setUpiId} />
        )}
      </View>

      {/* COD */}
      <TouchableOpacity
        style={[styles.paymentButton, paymentMethod === "COD" && styles.selectedPayment]}
        onPress={() => setPaymentMethod("COD")}
      >
        <Text style={styles.paymentText}>Cash on Delivery (COD)</Text>
      </TouchableOpacity>

      {/* Total */}
      <Text style={styles.total}>Total: ₹{getTotal()}</Text>

      {/* Checkout Button */}
      <TouchableOpacity style={styles.checkoutButton} onPress={handleCheckout}>
        <Text style={styles.checkoutText}>Confirm Order</Text>
      </TouchableOpacity>

      {/* Confirmation Modal */}
      <Modal visible={showModal} transparent animationType="slide">
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Ionicons name="checkmark-circle" size={80} color="#4BB543" />
            <Text style={styles.modalTitle}>Order Confirmed 🎉</Text>
            <Text style={styles.modalText}>Your order has been placed successfully.</Text>
            <Text style={styles.modalText}>Payment: {paymentMethod}</Text>
            <Text style={styles.modalText}>Total: ₹{getTotal()}</Text>
            <TouchableOpacity
              style={styles.closeButton}
              onPress={() => {
                setShowModal(false);
                router.push("/menu"); // ✅ Redirect to Menu
              }}
            >
              <Text style={styles.closeText}>OK</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flexGrow: 1, backgroundColor: "#1e1e1e", padding: 20 },
  title: { fontSize: 26, color: "#ff6347", fontWeight: "bold", marginBottom: 20 },
  label: { color: "#fff", fontSize: 16, marginTop: 15 },
  info: { color: "#fff", fontSize: 14, marginTop: 5 },
  paymentButton: { backgroundColor: "#2e2e2e", padding: 12, borderRadius: 8, marginTop: 10 },
  selectedPayment: { backgroundColor: "#1e90ff" },
  paymentText: { color: "#fff", fontSize: 16, textAlign: "center" },
  paymentForm: { marginTop: 10 },
  input: { backgroundColor: "#2e2e2e", color: "#fff", padding: 12, borderRadius: 8, marginTop: 8 },
  total: { color: "#ff6347", fontSize: 20, fontWeight: "bold", marginTop: 20 },
  checkoutButton: { backgroundColor: "#ff6347", padding: 15, borderRadius: 10, marginTop: 30 },
  checkoutText: { color: "#fff", fontSize: 18, fontWeight: "bold", textAlign: "center" },
  modalOverlay: { flex: 1, justifyContent: "center", alignItems: "center", backgroundColor: "rgba(0,0,0,0.7)" },
  modalContent: { width: "80%", backgroundColor: "#fff", padding: 20, borderRadius: 15, alignItems: "center" },
  modalTitle: { fontSize: 22, fontWeight: "bold", marginVertical: 10, color: "#333" },
  modalText: { fontSize: 16, color: "#444", marginVertical: 2 },
  closeButton: { backgroundColor: "#4BB543", padding: 12, borderRadius: 8, marginTop: 15, width: "100%" },
  closeText: { color: "#fff", fontSize: 16, fontWeight: "bold", textAlign: "center" },
});
