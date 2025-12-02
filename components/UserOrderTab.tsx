import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const UserOrderTab = () => {
  const [selectedSize, setSelectedSize] = useState('5L');
  const [quantity, setQuantity] = useState(1);

  const waterSizes = ['Slim Gallon', 'Round Gallon', '1kg Ice Cubes', '5kg Ice Cubes'];
  const prices = { 'Slim Gallon': 25, 'Round Gallon': 25, '1kg Ice Cubes': 15, '5kg Ice Cubes': 40 };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Place Your Order</Text>
      
      <View style={styles.sizeSelector}>
        <Text style={styles.sectionTitle}>Select Size</Text>
        <View style={styles.sizeOptions}>
          {waterSizes.map((size) => (
            <TouchableOpacity
              key={size}
              style={[
                styles.sizeOption,
                selectedSize === size && styles.selectedSize
              ]}
              onPress={() => setSelectedSize(size)}
            >
              <Text style={[
                styles.sizeText,
                selectedSize === size && styles.selectedSizeText
              ]}>{size}</Text>
              <Text style={styles.priceText}>₱{prices[size]}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      <View style={styles.quantitySelector}>
        <Text style={styles.sectionTitle}>Quantity</Text>
        <View style={styles.quantityControls}>
          <TouchableOpacity
            style={styles.quantityButton}
            onPress={() => setQuantity(Math.max(1, quantity - 1))}
          >
            <Ionicons name="remove" size={20} color="white" />
          </TouchableOpacity>
          <Text style={styles.quantityText}>{quantity}</Text>
          <TouchableOpacity
            style={styles.quantityButton}
            onPress={() => setQuantity(quantity + 1)}
          >
            <Ionicons name="add" size={20} color="white" />
          </TouchableOpacity>
        </View>
      </View>

      <View style={styles.orderSummary}>
        <Text style={styles.summaryTitle}>Order Summary</Text>
        <View style={styles.summaryRow}>
          <Text style={styles.summaryText}>{selectedSize} x {quantity}</Text>
          <Text style={styles.summaryPrice}>₱{prices[selectedSize] * quantity}</Text>
        </View>
      </View>

      <TouchableOpacity style={styles.orderButton}>
        <Text style={styles.orderButtonText}>Place Order</Text>
      </TouchableOpacity>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#0F172A',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: 'white',
    marginBottom: 30,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#94A3B8',
    marginBottom: 15,
  },
  sizeSelector: {
    marginBottom: 30,
  },
  sizeOptions: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  sizeOption: {
    backgroundColor: '#1E293B',
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    minWidth: 80,
    borderWidth: 2,
    borderColor: 'transparent',
  },
  selectedSize: {
    borderColor: '#3B82F6',
    backgroundColor: '#1E40AF20',
  },
  sizeText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
  selectedSizeText: {
    color: '#3B82F6',
  },
  priceText: {
    color: '#94A3B8',
    fontSize: 14,
    marginTop: 4,
  },
  quantitySelector: {
    marginBottom: 30,
  },
  quantityControls: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 20,
  },
  quantityButton: {
    backgroundColor: '#3B82F6',
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  quantityText: {
    color: 'white',
    fontSize: 20,
    fontWeight: '600',
    minWidth: 30,
    textAlign: 'center',
  },
  orderSummary: {
    backgroundColor: '#1E293B',
    padding: 20,
    borderRadius: 12,
    marginBottom: 30,
  },
  summaryTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: 'white',
    marginBottom: 15,
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  summaryText: {
    color: '#94A3B8',
    fontSize: 16,
  },
  summaryPrice: {
    color: '#3B82F6',
    fontSize: 18,
    fontWeight: '600',
  },
  orderButton: {
    backgroundColor: '#3B82F6',
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
  },
  orderButtonText: {
    color: 'white',
    fontSize: 18,
    fontWeight: '600',
  },
});

export default UserOrderTab;