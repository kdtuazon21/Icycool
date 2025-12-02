import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const UserDeliveryTab = () => {
  const deliveries = [
    {
      id: '1',
      status: 'In Transit',
      driver: 'Driver 1',
      eta: '15 mins',
      items: 'Round Gallon x 2',
      color: '#F59E0B'
    },
    {
      id: '2',
      status: 'Delivered',
      driver: 'Driver 2',
      eta: 'Completed',
      items: '1kg Ice Cubes x 1',
      color: '#10B981'
    },
    {
      id: '3',
      status: 'Pending',
      driver: 'Driver 3',
      eta: '2 hours',
      items: '5kg Ice Cubes x 1',
      color: '#6B7280'
    }
  ];

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'In Transit':
        return 'car-outline';
      case 'Delivered':
        return 'checkmark-circle-outline';
      case 'Pending':
        return 'time-outline';
      default:
        return 'help-circle-outline';
    }
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Delivery Tracking</Text>
      
      {deliveries.map((delivery) => (
        <View key={delivery.id} style={styles.deliveryCard}>
          <View style={styles.deliveryHeader}>
            <View style={styles.statusContainer}>
              <Ionicons 
                name={getStatusIcon(delivery.status)} 
                size={24} 
                color={delivery.color} 
              />
              <Text style={[styles.statusText, { color: delivery.color }]}>
                {delivery.status}
              </Text>
            </View>
            <Text style={styles.etaText}>{delivery.eta}</Text>
          </View>
          
          <View style={styles.deliveryDetails}>
            <View style={styles.detailRow}>
              <Ionicons name="person-outline" size={16} color="#94A3B8" />
              <Text style={styles.detailText}>Driver: {delivery.driver}</Text>
            </View>
            <View style={styles.detailRow}>
              <Ionicons name="water-outline" size={16} color="#94A3B8" />
              <Text style={styles.detailText}>Items: {delivery.items}</Text>
            </View>
          </View>
        </View>
      ))}
      
      <View style={styles.mapPlaceholder}>
        <Ionicons name="map-outline" size={48} color="#94A3B8" />
        <Text style={styles.mapText}>Live Tracking Map</Text>
        <Text style={styles.mapSubtext}>Track your delivery in real-time</Text>
      </View>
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
  deliveryCard: {
    backgroundColor: '#1E293B',
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    borderLeftWidth: 4,
    borderLeftColor: '#3B82F6',
  },
  deliveryHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  statusContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  statusText: {
    fontSize: 16,
    fontWeight: '600',
  },
  etaText: {
    color: '#94A3B8',
    fontSize: 14,
  },
  deliveryDetails: {
    gap: 8,
  },
  detailRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  detailText: {
    color: '#94A3B8',
    fontSize: 14,
  },
  mapPlaceholder: {
    backgroundColor: '#1E293B',
    borderRadius: 12,
    padding: 40,
    alignItems: 'center',
    marginTop: 20,
    borderWidth: 2,
    borderColor: '#374151',
    borderStyle: 'dashed',
  },
  mapText: {
    color: 'white',
    fontSize: 18,
    fontWeight: '600',
    marginTop: 12,
  },
  mapSubtext: {
    color: '#94A3B8',
    fontSize: 14,
    marginTop: 4,
  },
});

export default UserDeliveryTab;