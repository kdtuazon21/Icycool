import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const UserUpdateSubscriptionTab = () => {
  const [selectedPlan, setSelectedPlan] = useState('premium');
  const [selectedPayment, setSelectedPayment] = useState('card');

  const plans = [
    {
      id: 'basic',
      name: 'Basic',
      price: 299,
      delivery: '15 deliveries/month',
      popular: false
    },
    {
      id: 'standard',
      name: 'Standard',
      price: 499,
      delivery: '25 deliveries/month',
      popular: true
    },
    {
      id: 'premium',
      name: 'Premium',
      price: 799,
      delivery: 'Unlimited deliveries',
      popular: false
    }
  ];

  const paymentMethods = [
    { id: 'card', name: 'Credit/Debit Card', icon: 'card-outline' },
    { id: 'paypal', name: 'PayPal', icon: 'logo-paypal' },
    { id: 'gcash', name: 'GCash', icon: 'wallet-outline' }
  ];

  const handleUpdateSubscription = () => {
    Alert.alert(
      'Update Subscription',
      `Are you sure you want to update to ${plans.find(p => p.id === selectedPlan)?.name} plan?`,
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Update', onPress: () => Alert.alert('Success', 'Subscription updated successfully!') }
      ]
    );
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Update Subscription</Text>
      
      <View style={styles.currentPlan}>
        <Text style={styles.currentTitle}>Current Plan</Text>
        <View style={styles.currentDetails}>
          <Text style={styles.currentText}>Premium Plan - Active</Text>
          <Text style={styles.currentSubtext}>Next billing: Dec 15, 2024</Text>
          <Text style={styles.currentSubtext}>₱799/month</Text>
        </View>
      </View>

      <Text style={styles.sectionTitle}>Choose New Plan</Text>
      <View style={styles.plansContainer}>
        {plans.map((plan) => (
          <TouchableOpacity
            key={plan.id}
            style={[
              styles.planCard,
              selectedPlan === plan.id && styles.selectedPlan,
              plan.popular && styles.popularPlan
            ]}
            onPress={() => setSelectedPlan(plan.id)}
          >
            {plan.popular && (
              <View style={styles.popularBadge}>
                <Text style={styles.popularText}>POPULAR</Text>
              </View>
            )}
            <Text style={styles.planName}>{plan.name}</Text>
            <Text style={styles.planPrice}>₱{plan.price}/month</Text>
            <Text style={styles.planDelivery}>{plan.delivery}</Text>
            {selectedPlan === plan.id && (
              <Ionicons name="checkmark-circle" size={24} color="#10B981" style={styles.checkmark} />
            )}
          </TouchableOpacity>
        ))}
      </View>

      <Text style={styles.sectionTitle}>Payment Method</Text>
      <View style={styles.paymentContainer}>
        {paymentMethods.map((method) => (
          <TouchableOpacity
            key={method.id}
            style={[
              styles.paymentMethod,
              selectedPayment === method.id && styles.selectedPayment
            ]}
            onPress={() => setSelectedPayment(method.id)}
          >
            <Ionicons name={method.icon} size={24} color="#94A3B8" />
            <Text style={styles.paymentText}>{method.name}</Text>
            {selectedPayment === method.id && (
              <Ionicons name="checkmark-circle" size={20} color="#10B981" />
            )}
          </TouchableOpacity>
        ))}
      </View>

      <TouchableOpacity style={styles.updateButton} onPress={handleUpdateSubscription}>
        <Text style={styles.updateText}>Update Subscription</Text>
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
    marginBottom: 20,
  },
  currentPlan: {
    backgroundColor: '#1E293B',
    borderRadius: 12,
    padding: 20,
    marginBottom: 30,
    borderWidth: 1,
    borderColor: '#10B981',
  },
  currentTitle: {
    color: 'white',
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 8,
  },
  currentDetails: {
    gap: 4,
  },
  currentText: {
    color: '#10B981',
    fontSize: 16,
    fontWeight: '500',
  },
  currentSubtext: {
    color: '#94A3B8',
    fontSize: 14,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#94A3B8',
    marginBottom: 15,
    marginTop: 10,
  },
  plansContainer: {
    gap: 12,
    marginBottom: 20,
  },
  planCard: {
    backgroundColor: '#1E293B',
    borderRadius: 12,
    padding: 20,
    borderWidth: 2,
    borderColor: 'transparent',
    position: 'relative',
  },
  selectedPlan: {
    borderColor: '#3B82F6',
    backgroundColor: '#1E40AF20',
  },
  popularPlan: {
    borderColor: '#F59E0B',
  },
  popularBadge: {
    position: 'absolute',
    top: -8,
    right: 16,
    backgroundColor: '#F59E0B',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
  },
  popularText: {
    color: 'white',
    fontSize: 10,
    fontWeight: 'bold',
  },
  planName: {
    color: 'white',
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 8,
  },
  planPrice: {
    color: '#3B82F6',
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  planDelivery: {
    color: '#94A3B8',
    fontSize: 14,
  },
  checkmark: {
    position: 'absolute',
    top: 16,
    right: 16,
  },
  paymentContainer: {
    gap: 12,
    marginBottom: 30,
  },
  paymentMethod: {
    backgroundColor: '#1E293B',
    borderRadius: 12,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    borderWidth: 2,
    borderColor: 'transparent',
  },
  selectedPayment: {
    borderColor: '#3B82F6',
    backgroundColor: '#1E40AF20',
  },
  paymentText: {
    color: 'white',
    fontSize: 16,
    flex: 1,
  },
  updateButton: {
    backgroundColor: '#10B981',
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginBottom: 20,
  },
  updateText: {
    color: 'white',
    fontSize: 18,
    fontWeight: '600',
  },
});

export default UserUpdateSubscriptionTab;