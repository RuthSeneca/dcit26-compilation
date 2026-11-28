import React, { useState, useEffect } from 'react';

import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  StatusBar,
  SafeAreaView,
  BackHandler,
} from 'react-native';

const products = [
  {
    key: '1',
    title: 'Xbox',
    description: 'Xbox - A gaming console to entertain people. Manufactured by Microsoft.',
    rating: 4.6,
  },
  {
    key: '2',
    title: 'PS5',
    description: 'PlayStation 5 - A gaming console that offers high-quality and entertaining gaming experience. Developed by Sony.',
    rating: 4.9,
  },
  {
    key: '3',
    title: 'Nintendo Switch',
    description: 'Nintendo Switch - A portable gaming console that allows users to play games at home or anywhere. Developed by Nintendo.',
    rating: 4.0,
  },
];

export default function App() {

  const [selectedProduct, setSelectedProduct] = useState(null);

  useEffect(() => {

    const backAction = () => {
      if (selectedProduct !== null) {
        setSelectedProduct(null);
        return true;
      }

      return false;
    };

    const backHandler = BackHandler.addEventListener(
      'hardwareBackPress',
      backAction
    );

    return () => backHandler.remove();

  }, [selectedProduct]);

  const renderProduct = ({ item }) => (
    <TouchableOpacity
      style={styles.productItem}
      onPress={() => setSelectedProduct(item)}
      activeOpacity={0.7}
      accessibilityRole="button"
      accessibilityLabel={`View ${item.title} details`}
    >
      <Text style={styles.productTitle}>
        {item.title}
      </Text>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.app}>

      <StatusBar
        barStyle="dark-content"
        backgroundColor="#FFFFFF"
      />

      {/* HEADER */}
      <View style={styles.header}>

        {selectedProduct !== null && (
          <TouchableOpacity
            onPress={() => setSelectedProduct(null)}
            style={styles.backButton}
            accessibilityRole="button"
            accessibilityLabel="Go back"
          >
            <Text style={styles.backText}>‹</Text>
          </TouchableOpacity>
        )}

        <Text style={styles.headerTitle}>
          {selectedProduct ? 'Product' : 'Home'}
        </Text>

      </View>

      {selectedProduct === null ? (

        <View style={styles.container}>

          <FlatList
            data={products}
            renderItem={renderProduct}
            keyExtractor={(item) => item.key}
            contentContainerStyle={styles.list}
          />

        </View>

      ) : (

        <View style={styles.productContainer}>

          <Text style={styles.detailTitle}>
            {selectedProduct.title}
          </Text>

          <Text style={styles.detailText}>
            Rating: {selectedProduct.rating}/5
          </Text>

          <Text style={styles.detailText}>
            {selectedProduct.description}
          </Text>

        </View>

      )}

    </SafeAreaView>
  );
}

const styles = StyleSheet.create({

  app: {
    flex: 1,
    backgroundColor: '#F2F2F2',
  },

  header: {
    height: 55,
    backgroundColor: '#FFFFFF',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#DDDDDD',
  },

  headerTitle: {
    fontSize: 16,
    color: '#222222',
    marginLeft: 10,
  },

  backButton: {
    paddingRight: 5,
    justifyContent: 'center',
  },

  backText: {
    fontSize: 30,
    color: '#333333',
  },

  container: {
    flex: 1,
    backgroundColor: '#F2F2F2',
  },

  list: {
    padding: 10,
  },

  productItem: {
    backgroundColor: '#EEEEEE',
    borderWidth: 1,
    borderColor: '#AAAAAA',
    padding: 8,
    marginBottom: 5,
  },

  productTitle: {
    fontSize: 12,
    color: '#333333',
  },

  productContainer: {
    flex: 1,
    backgroundColor: '#F2F2F2',
    padding: 15,
    alignItems: 'flex-start',
  },

  detailTitle: {
    fontSize: 16,
    color: '#222222',
    marginBottom: 5,
  },

  detailText: {
    fontSize: 12,
    color: '#333333',
    marginBottom: 5,
    lineHeight: 18,
  },

});