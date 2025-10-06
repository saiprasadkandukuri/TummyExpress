import React, { useEffect, useState, useContext } from "react";
import {View,Text,FlatList,Image,StyleSheet,ActivityIndicator,TouchableOpacity,Dimensions,} from "react-native";
import { CartContext } from "../CartContext";
import { Link } from "expo-router";

const API_URL = "https://www.themealdb.com/api/json/v1/1/search.php?s=";

export default function MenuScreen() {
  const [menuItems, setMenuItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const { addToCart, cartItems } = useContext(CartContext);

  const screenWidth = Dimensions.get("window").width;
  const numColumns = 2;
  const spacing = 15;
  const cardWidth = (screenWidth - spacing * (numColumns + 1)) / numColumns;

  useEffect(() => {
    fetch(API_URL)
      .then((res) => res.json())
      .then((data) => {
        setMenuItems(data.meals || []);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#ff6347" />
        <Text style={styles.loadingText}>Cooking delicious meals for you...</Text>
      </View>
    );
  }

  return (
    <View style={[styles.container, { padding: spacing }]}>
      {/* Cart Button */}
      <Link href="/cart" style={styles.cartLink}>
        🛒 View Cart ({cartItems.length})
      </Link>

      {/* Grid */}
      <FlatList
        data={menuItems}
        keyExtractor={(item) => item.idMeal}
        numColumns={numColumns}
        columnWrapperStyle={{ justifyContent: "space-between", marginBottom: spacing }}
        contentContainerStyle={{ paddingBottom: 80 }}
        renderItem={({ item }) => (
          <View style={[styles.card, { width: cardWidth }]}>
            <Image source={{ uri: item.strMealThumb }} style={styles.image} />

            <View style={styles.cardContent}>
              <Text style={styles.itemName} numberOfLines={2}>
                {item.strMeal}
              </Text>
              <Text style={styles.itemPrice}>
                ₹{item.price || (item.price = Math.floor(Math.random() * 400 + 150))}
              </Text>
              <TouchableOpacity
                style={styles.button}
                onPress={() => addToCart(item)}
              >
                <Text style={styles.buttonText}>Add +</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {flex: 1,backgroundColor: "#0d0d0d",paddingTop: 15,},
  loadingContainer: {flex: 1,justifyContent: "center",alignItems: "center",backgroundColor: "#0d0d0d",},
  loadingText: {color: "#fff",marginTop: 12,fontSize: 16,fontStyle: "italic",},
  cartLink: {color: "#fff",backgroundColor: "#ff6347",paddingVertical: 12,borderRadius: 12,textAlign: "center",fontSize: 18,fontWeight: "bold",marginBottom: 20,shadowColor: "#ff6347",shadowOffset: { width: 0, height: 3 },shadowOpacity: 0.5,shadowRadius: 5,elevation: 6,},
  card: {backgroundColor: "#1a1a1a",borderRadius: 16,overflow: "hidden",shadowColor: "#000",shadowOffset: { width: 0, height: 4 },shadowOpacity: 0.3,shadowRadius: 6,elevation: 6,},
  image: {width: "100%",height: 150,},
  cardContent: {padding: 10,alignItems: "center",},
  itemName: {color: "#fff",fontSize: 14,fontWeight: "600",textAlign: "center",marginBottom: 6,},
  itemPrice: {color: "#ff6347",fontSize: 16,fontWeight: "bold",marginBottom: 10,},
  button: {backgroundColor: "#ff6347",paddingVertical: 8,paddingHorizontal: 20,borderRadius: 20,shadowColor: "#ff6347",shadowOffset: { width: 0, height: 2 },shadowOpacity: 0.4,shadowRadius: 4,elevation: 4,},
  buttonText: {color: "#fff",fontSize: 14,fontWeight: "bold",},
});
