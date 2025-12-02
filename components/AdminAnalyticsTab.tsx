import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const AdminAnalyticsTab = () => {
  const metrics = [
    {
      title: 'Total Users',
      value: '2,847',
      change: '+12%',
      positive: true,
      icon: 'people-outline'
    },
    {
      title: 'Active Subscribers',
      value: '1,234',
      change: '+8%',
      positive: true,
      icon: 'card-outline'
    },
    {
      title: 'Monthly Revenue',
      value: '₱45,680',
      change: '+15%',
      positive: true,
      icon: 'trending-up-outline'
    },
    {
      title: 'Deliveries Today',
      value: '156',
      change: '-3%',
      positive: false,
      icon: 'car-outline'
    }
  ];

  const topDrivers = [
    { name: 'Rider 1', deliveries: 45, rating: 4.9 },
    { name: 'Rider 2', deliveries: 42, rating: 4.8 },
    { name: 'Rider 3', deliveries: 38, rating: 4.7 }
  ];

  const recentOrders = [
    { id: '#1234', customer: 'Customer 1', amount: '₱25', status: 'Delivered' },
    { id: '#1235', customer: 'Customer 2', amount: '₱40', status: 'In Transit' },
    { id: '#1236', customer: 'Customer 3', amount: '₱15', status: 'Pending' }
  ];

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Analytics Dashboard</Text>
      
      <View style={styles.metricsGrid}>
        {metrics.map((metric, index) => (
          <View key={index} style={styles.metricCard}>
            <View style={styles.metricHeader}>
              <Ionicons name={metric.icon} size={24} color="#3B82F6" />
              <Text style={[
                styles.changeText,
                { color: metric.positive ? '#10B981' : '#EF4444' }
              ]}>
                {metric.change}
              </Text>
            </View>
            <Text style={styles.metricValue}>{metric.value}</Text>
            <Text style={styles.metricTitle}>{metric.title}</Text>
          </View>
        ))}
      </View>

      <View style={styles.chartPlaceholder}>
        <Ionicons name="bar-chart-outline" size={48} color="#94A3B8" />
        <Text style={styles.chartTitle}>Revenue Chart</Text>
        <Text style={styles.chartSubtitle}>Monthly performance overview</Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Top Performing Drivers</Text>
        {topDrivers.map((driver, index) => (
          <View key={index} style={styles.driverRow}>
            <View style={styles.rankBadge}>
              <Text style={styles.rankText}>{index + 1}</Text>
            </View>
            <View style={styles.driverInfo}>
              <Text style={styles.driverName}>{driver.name}</Text>
              <Text style={styles.driverStats}>
                {driver.deliveries} deliveries • {driver.rating} ⭐
              </Text>
            </View>
          </View>
        ))}
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Recent Orders</Text>
        {recentOrders.map((order, index) => (
          <View key={index} style={styles.orderRow}>
            <View style={styles.orderInfo}>
              <Text style={styles.orderId}>{order.id}</Text>
              <Text style={styles.customerName}>{order.customer}</Text>
            </View>
            <View style={styles.orderDetails}>
              <Text style={styles.orderAmount}>{order.amount}</Text>
              <Text style={[
                styles.orderStatus,
                { color: order.status === 'Delivered' ? '#10B981' : 
                         order.status === 'In Transit' ? '#F59E0B' : '#94A3B8' }
              ]}>
                {order.status}
              </Text>
            </View>
          </View>
        ))}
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
    marginBottom: 20,
  },
  metricsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
    marginBottom: 20,
  },
  metricCard: {
    backgroundColor: '#1E293B',
    borderRadius: 12,
    padding: 16,
    width: '48%',
  },
  metricHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  changeText: {
    fontSize: 12,
    fontWeight: '600',
  },
  metricValue: {
    fontSize: 24,
    fontWeight: 'bold',
    color: 'white',
    marginBottom: 4,
  },
  metricTitle: {
    fontSize: 12,
    color: '#94A3B8',
  },
  chartPlaceholder: {
    backgroundColor: '#1E293B',
    borderRadius: 12,
    padding: 40,
    alignItems: 'center',
    marginBottom: 20,
    borderWidth: 2,
    borderColor: '#374151',
    borderStyle: 'dashed',
  },
  chartTitle: {
    color: 'white',
    fontSize: 18,
    fontWeight: '600',
    marginTop: 12,
  },
  chartSubtitle: {
    color: '#94A3B8',
    fontSize: 14,
    marginTop: 4,
  },
  section: {
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: 'white',
    marginBottom: 12,
  },
  driverRow: {
    backgroundColor: '#1E293B',
    borderRadius: 8,
    padding: 12,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
    gap: 12,
  },
  rankBadge: {
    backgroundColor: '#3B82F6',
    width: 24,
    height: 24,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  rankText: {
    color: 'white',
    fontSize: 12,
    fontWeight: 'bold',
  },
  driverInfo: {
    flex: 1,
  },
  driverName: {
    color: 'white',
    fontSize: 14,
    fontWeight: '500',
  },
  driverStats: {
    color: '#94A3B8',
    fontSize: 12,
    marginTop: 2,
  },
  orderRow: {
    backgroundColor: '#1E293B',
    borderRadius: 8,
    padding: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  orderInfo: {
    flex: 1,
  },
  orderId: {
    color: '#3B82F6',
    fontSize: 14,
    fontWeight: '500',
  },
  customerName: {
    color: '#94A3B8',
    fontSize: 12,
    marginTop: 2,
  },
  orderDetails: {
    alignItems: 'flex-end',
  },
  orderAmount: {
    color: 'white',
    fontSize: 14,
    fontWeight: '600',
  },
  orderStatus: {
    fontSize: 12,
    marginTop: 2,
  },
});

export default AdminAnalyticsTab;