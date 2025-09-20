import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Dimensions,
  RefreshControl,
  Alert,
  SafeAreaView,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Ionicons } from '@expo/vector-icons';

const { width, height } = Dimensions.get('window');

const HomeScreen = ({ navigation }) => {
  const [userData, setUserData] = useState(null);
  const [refreshing, setRefreshing] = useState(false);
  const [quickActions] = useState([
    {
      id: 1,
      title: 'Book Vehicle',
      subtitle: 'Bike, Car & more',
      icon: 'car',
      color: '#2196F3',
      screen: 'Booking',
    },
    {
      id: 2,
      title: 'Track Ride',
      subtitle: 'Live tracking',
      icon: 'location',
      color: '#FF9800',
      screen: 'Tracking',
    },
    {
      id: 3,
      title: 'Ride History',
      subtitle: 'Past trips',
      icon: 'time',
      color: '#9C27B0',
      screen: 'RideHistory',
    },
    {
      id: 4,
      title: 'Payment',
      subtitle: 'Manage payments',
      icon: 'card',
      color: '#4CAF50',
      screen: 'Payment',
    },
  ]);

  const [nearbyDrivers] = useState([
    { id: 1, name: 'John Doe', rating: 4.8, distance: '0.5 km', eta: '2 min' },
    { id: 2, name: 'Jane Smith', rating: 4.9, distance: '0.8 km', eta: '3 min' },
    { id: 3, name: 'Mike Johnson', rating: 4.7, distance: '1.2 km', eta: '5 min' },
  ]);

  useEffect(() => {
    loadUserData();
  }, []);

  const loadUserData = async () => {
    try {
      const email = await AsyncStorage.getItem('userEmail');
      const userDataString = await AsyncStorage.getItem('userData');
      const userData = userDataString ? JSON.parse(userDataString) : null;
      
      setUserData({
        email,
        ...userData,
      });
    } catch (error) {
      console.log('Error loading user data:', error);
    }
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await loadUserData();
    setRefreshing(false);
  };

  const handleQuickAction = (action) => {
    if (action.screen === 'Booking' || action.screen === 'Tracking') {
      navigation.navigate(action.screen);
    } else {
      navigation.navigate(action.screen);
    }
  };

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good Morning';
    if (hour < 18) return 'Good Afternoon';
    return 'Good Evening';
  };

  const handleBookDriver = (driver) => {
    Alert.alert(
      'Book Driver',
      `Book ride with ${driver.name}?\nRating: ${driver.rating} ⭐\nETA: ${driver.eta}`,
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Book Now', onPress: () => navigation.navigate('Booking') },
      ]
    );
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView
        style={styles.container}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.header}>
          <View style={styles.userInfo}>
            <View style={styles.avatar}>
              <Text style={styles.avatarText}>
                {userData?.firstName ? userData.firstName[0] : 'U'}
              </Text>
            </View>
            <View style={styles.userDetails}>
              <Text style={styles.greeting}>{getGreeting()}</Text>
              <Text style={styles.userName}>
                {userData?.firstName ? `${userData.firstName} ${userData.lastName}` : 'User'}
              </Text>
            </View>
          </View>
          <TouchableOpacity
            style={styles.notificationButton}
            onPress={() => Alert.alert('Notifications', 'No new notifications')}
          >
            <Ionicons name="notifications" size={24} color="white" />
            <View style={styles.notificationBadge} />
          </TouchableOpacity>
        </View>

        <View style={styles.content}>
          {/* Quick Actions */}
          <View style={styles.card}>
            <Text style={styles.cardTitle}>🚗 Quick Actions</Text>
            <View style={styles.quickActionsGrid}>
              {quickActions.map((action) => (
                <TouchableOpacity
                  key={action.id}
                  style={styles.quickActionItem}
                  onPress={() => handleQuickAction(action)}
                >
                  <View style={[styles.actionIcon, { backgroundColor: action.color }]}>
                    <Ionicons name={action.icon} size={24} color="white" />
                  </View>
                  <View style={styles.actionTextContainer}>
                    <Text style={styles.actionTitle}>{action.title}</Text>
                    <Text style={styles.actionSubtitle}>{action.subtitle}</Text>
                  </View>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          {/* Nearby Drivers */}
          <View style={styles.card}>
            <Text style={styles.cardTitle}>📍 Nearby Drivers</Text>
            {nearbyDrivers.map((driver) => (
              <View key={driver.id} style={styles.driverItem}>
                <View style={styles.driverAvatar}>
                  <Text style={styles.driverInitials}>
                    {driver.name.split(' ').map(n => n[0]).join('')}
                  </Text>
                </View>
                <View style={styles.driverInfo}>
                  <Text style={styles.driverName}>{driver.name}</Text>
                  <View style={styles.driverRating}>
                    <Ionicons name="star" size={16} color="#FFD700" />
                    <Text style={styles.ratingText}>{driver.rating}</Text>
                  </View>
                  <Text style={styles.vehicleInfo}>
                    Toyota Camry • White • ABC-123
                  </Text>
                </View>
                <View style={styles.driverLocation}>
                  <Text style={styles.distanceText}>{driver.distance}</Text>
                  <Text style={styles.etaText}>ETA: {driver.eta}</Text>
                </View>
                <TouchableOpacity
                  style={styles.bookButton}
                  onPress={() => handleBookDriver(driver)}
                >
                  <Text style={styles.bookButtonText}>Book</Text>
                </TouchableOpacity>
              </View>
            ))}
          </View>

          {/* Recent Activity */}
          <View style={styles.card}>
            <Text style={styles.cardTitle}>📊 Recent Activity</Text>
            <View style={styles.activityItem}>
              <Ionicons name="checkmark-circle" size={20} color="#4CAF50" />
              <View style={styles.activityContent}>
                <Text style={styles.activityTitle}>Ride Completed</Text>
                <Text style={styles.activitySubtitle}>From Central Park to Airport - ₹1,295</Text>
                <Text style={styles.activityTime}>2 hours ago</Text>
              </View>
            </View>
            <View style={styles.activityItem}>
              <Ionicons name="card" size={20} color="#2196F3" />
              <View style={styles.activityContent}>
                <Text style={styles.activityTitle}>Payment Received</Text>
                <Text style={styles.activitySubtitle}>Payment of ₹1,295 received</Text>
                <Text style={styles.activityTime}>2 hours ago</Text>
              </View>
            </View>
            <View style={styles.activityItem}>
              <Ionicons name="star" size={20} color="#FFD700" />
              <View style={styles.activityContent}>
                <Text style={styles.activityTitle}>Rating Given</Text>
                <Text style={styles.activitySubtitle}>You rated John Doe 5 stars</Text>
                <Text style={styles.activityTime}>2 hours ago</Text>
              </View>
            </View>
          </View>

          {/* Promotions */}
          <View style={styles.card}>
            <Text style={styles.cardTitle}>🎁 Special Offers</Text>
            <View style={styles.promotionItem}>
              <View style={styles.promotionGradient}>
                <Ionicons name="gift" size={30} color="white" />
                <View style={styles.promotionContent}>
                  <Text style={styles.promotionTitle}>20% Off</Text>
                  <Text style={styles.promotionSubtitle}>Your next ride</Text>
                </View>
              </View>
            </View>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#2196F3',
  },
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
  },
  header: {
    backgroundColor: '#2196F3',
    paddingTop: 10,
    paddingBottom: 20,
    paddingHorizontal: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    minHeight: 100,
  },
  userInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 15,
  },
  avatarText: {
    fontSize: 20,
    fontWeight: 'bold',
    color: 'white',
  },
  userDetails: {
    flex: 1,
  },
  greeting: {
    fontSize: 16,
    color: 'rgba(255, 255, 255, 0.8)',
  },
  userName: {
    fontSize: 20,
    fontWeight: 'bold',
    color: 'white',
  },
  notificationButton: {
    position: 'relative',
    padding: 10,
  },
  notificationBadge: {
    position: 'absolute',
    top: 8,
    right: 8,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#FF4081',
  },
  content: {
    padding: 16,
    paddingBottom: 100, // Extra padding for bottom navigation
  },
  card: {
    backgroundColor: 'white',
    borderRadius: 15,
    padding: 16,
    marginBottom: 16,
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 15,
    color: '#333',
  },
  quickActionsGrid: {
    flexDirection: 'column',
    gap: 12,
  },
  quickActionItem: {
    width: '100%', // Full width
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    backgroundColor: '#F8F9FA',
    borderRadius: 12,
    marginBottom: 12,
    minHeight: 70,
    justifyContent: 'flex-start',
  },
  actionIcon: {
    width: 50,
    height: 50,
    borderRadius: 25,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 15,
  },
  actionTextContainer: {
    flex: 1,
  },
  actionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 2,
  },
  actionSubtitle: {
    fontSize: 14,
    color: '#757575',
  },
  driverItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 4,
    borderBottomWidth: 1,
    borderBottomColor: '#E0E0E0',
    minHeight: 70,
  },
  driverAvatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#E0E0E0',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 15,
  },
  driverInitials: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#333',
  },
  driverInfo: {
    flex: 1,
  },
  driverName: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 5,
    color: '#333',
  },
  driverRating: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 5,
  },
  ratingText: {
    marginLeft: 5,
    fontSize: 14,
    color: '#757575',
  },
  vehicleInfo: {
    fontSize: 12,
    color: '#757575',
  },
  driverLocation: {
    alignItems: 'flex-end',
    marginRight: 10,
  },
  distanceText: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#2196F3',
  },
  etaText: {
    fontSize: 12,
    color: '#757575',
  },
  bookButton: {
    backgroundColor: '#2196F3',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 20,
    minWidth: 60,
    alignItems: 'center',
  },
  bookButtonText: {
    color: 'white',
    fontSize: 12,
    fontWeight: 'bold',
  },
  activityItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#E0E0E0',
  },
  activityContent: {
    flex: 1,
    marginLeft: 15,
  },
  activityTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 5,
    color: '#333',
  },
  activitySubtitle: {
    fontSize: 14,
    color: '#757575',
    marginBottom: 5,
  },
  activityTime: {
    fontSize: 12,
    color: '#9E9E9E',
  },
  promotionItem: {
    borderRadius: 10,
    overflow: 'hidden',
  },
  promotionGradient: {
    backgroundColor: '#FF6B6B',
    flexDirection: 'row',
    alignItems: 'center',
    padding: 20,
  },
  promotionContent: {
    marginLeft: 15,
  },
  promotionTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: 'white',
  },
  promotionSubtitle: {
    fontSize: 16,
    color: 'rgba(255, 255, 255, 0.8)',
  },
});

export default HomeScreen;
