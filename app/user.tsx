import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, SafeAreaView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import UserOrderTab from '../components/UserOrderTab';
import UserDeliveryTab from '../components/UserDeliveryTab';
import UserSubscriptionTab from '../components/UserSubscriptionTab';
import UserUpdateSubscriptionTab from '../components/UserUpdateSubscriptionTab';

const UserDashboard = () => {
  const [activeTab, setActiveTab] = useState('order');

  const tabs = [
    { id: 'order', name: 'Order', icon: 'water-outline' },
    { id: 'delivery', name: 'Delivery', icon: 'car-outline' },
    { id: 'subscription', name: 'Subscription', icon: 'card-outline' },
    { id: 'update', name: 'Update', icon: 'settings-outline' }
  ];

  const renderContent = () => {
    switch (activeTab) {
      case 'order':
        return <UserOrderTab />;
      case 'delivery':
        return <UserDeliveryTab />;
      case 'subscription':
        return <UserSubscriptionTab />;
      case 'update':
        return <UserUpdateSubscriptionTab />;
      default:
        return <UserOrderTab />;
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>IcyCool</Text>
        <Text style={styles.headerSubtitle}>Welcome back, Customer 1!</Text>
      </View>
      
      <View style={styles.tabContainer}>
        {tabs.map((tab) => (
          <TouchableOpacity
            key={tab.id}
            style={[
              styles.tab,
              activeTab === tab.id && styles.activeTab
            ]}
            onPress={() => setActiveTab(tab.id)}
          >
            <Ionicons 
              name={tab.icon} 
              size={18} 
              color={activeTab === tab.id ? '#3B82F6' : '#94A3B8'} 
            />
            <Text style={[
              styles.tabText,
              activeTab === tab.id && styles.activeTabText
            ]}>
              {tab.name}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
      
      <View style={styles.content}>
        {renderContent()}
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0F172A',
  },
  header: {
    padding: 20,
    paddingTop: 10,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#38BDF8',
    marginBottom: 4,
  },
  headerSubtitle: {
    fontSize: 16,
    color: '#94A3B8',
  },
  tabContainer: {
    flexDirection: 'row',
    backgroundColor: '#1E293B',
    marginHorizontal: 20,
    borderRadius: 12,
    padding: 4,
  },
  tab: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    paddingHorizontal: 6,
    borderRadius: 8,
    gap: 4,
  },
  activeTab: {
    backgroundColor: '#0F172A',
  },
  tabText: {
    fontSize: 12,
    fontWeight: '500',
    color: '#94A3B8',
  },
  activeTabText: {
    color: '#3B82F6',
    fontWeight: '600',
  },
  content: {
    flex: 1,
  },
});

export default UserDashboard;