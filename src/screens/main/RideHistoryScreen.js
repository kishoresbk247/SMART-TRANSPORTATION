import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const RideHistoryScreen = ({ navigation }) => {
  const [selectedFilter, setSelectedFilter] = useState('all');
  
  const filters = [
    { id: 'all', label: 'All' },
    { id: 'completed', label: 'Completed' },
    { id: 'cancelled', label: 'Cancelled' },
  ];

  const rideHistory = [
    {
      id: 1,
      date: '2023-12-15',
      time: '2:30 PM',
      from: 'Central Park',
      to: 'JFK Airport',
      distance: '25.3 km',
      duration: '35 min',
      fare: 1295,
      status: 'completed',
      driver: 'John Doe',
      rating: 5,
      vehicle: 'Toyota Camry',
    },
    {
      id: 2,
      date: '2023-12-14',
      time: '9:15 AM',
      from: 'Home',
      to: 'Office',
      distance: '8.7 km',
      duration: '18 min',
      fare: 730,
      status: 'completed',
      driver: 'Jane Smith',
      rating: 4,
      vehicle: 'Honda Civic',
    },
    {
      id: 3,
      date: '2023-12-12',
      time: '6:45 PM',
      from: 'Mall',
      to: 'Home',
      distance: '12.1 km',
      duration: '22 min',
      fare: 1025,
      status: 'cancelled',
      driver: 'Mike Johnson',
      rating: null,
      vehicle: 'Nissan Altima',
    },
  ];

  const filteredRides = rideHistory.filter(ride => 
    selectedFilter === 'all' || ride.status === selectedFilter
  );

  const getStatusColor = (status) => {
    switch (status) {
      case 'completed': return '#4CAF50';
      case 'cancelled': return '#F44336';
      default: return '#757575';
    }
  };

  const renderStars = (rating) => {
    if (!rating) return null;
    
    return (
      <View style={styles.starsContainer}>
        {[1, 2, 3, 4, 5].map((star) => (
          <Ionicons
            key={star}
            name="star"
            size={16}
            color={star <= rating ? '#FFD700' : '#E0E0E0'}
          />
        ))}
      </View>
    );
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Ride History</Text>
      </View>

      <View style={styles.content}>
        {/* Filter Chips */}
        <View style={styles.filterContainer}>
          {filters.map((filter) => (
            <TouchableOpacity
              key={filter.id}
              style={[
                styles.filterChip,
                selectedFilter === filter.id && styles.filterChipSelected,
              ]}
              onPress={() => setSelectedFilter(filter.id)}
            >
              <Text
                style={[
                  styles.filterChipText,
                  selectedFilter === filter.id && styles.filterChipTextSelected,
                ]}
              >
                {filter.label}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Ride List */}
        <ScrollView showsVerticalScrollIndicator={false}>
          {filteredRides.map((ride) => (
            <View key={ride.id} style={styles.rideCard}>
              <View style={styles.rideHeader}>
                <View style={styles.rideDate}>
                  <Text style={styles.dateText}>{ride.date}</Text>
                  <Text style={styles.timeText}>{ride.time}</Text>
                </View>
                <View style={[styles.statusBadge, { backgroundColor: getStatusColor(ride.status) }]}>
                  <Text style={styles.statusText}>
                    {ride.status.charAt(0).toUpperCase() + ride.status.slice(1)}
                  </Text>
                </View>
              </View>

              <View style={styles.rideRoute}>
                <View style={styles.routePoint}>
                  <Ionicons name="location" size={16} color="#4CAF50" />
                  <Text style={styles.routeText}>{ride.from}</Text>
                </View>
                <View style={styles.routeLine} />
                <View style={styles.routePoint}>
                  <Ionicons name="flag" size={16} color="#F44336" />
                  <Text style={styles.routeText}>{ride.to}</Text>
                </View>
              </View>

              <View style={styles.rideDetails}>
                <View style={styles.detailItem}>
                  <Ionicons name="car" size={16} color="#757575" />
                  <Text style={styles.detailText}>{ride.vehicle}</Text>
                </View>
                <View style={styles.detailItem}>
                  <Ionicons name="person" size={16} color="#757575" />
                  <Text style={styles.detailText}>{ride.driver}</Text>
                </View>
                <View style={styles.detailItem}>
                  <Ionicons name="time" size={16} color="#757575" />
                  <Text style={styles.detailText}>{ride.duration}</Text>
                </View>
              </View>

              <View style={styles.rideFooter}>
              <View style={styles.fareContainer}>
                <Text style={styles.fareLabel}>Fare:</Text>
                <Text style={styles.fareAmount}>₹{ride.fare.toLocaleString()}</Text>
              </View>
                {ride.status === 'completed' && (
                  <View style={styles.ratingContainer}>
                    <Text style={styles.ratingLabel}>Your Rating:</Text>
                    {renderStars(ride.rating)}
                  </View>
                )}
              </View>
            </View>
          ))}
        </ScrollView>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
  },
  header: {
    backgroundColor: '#2196F3',
    paddingTop: 50,
    paddingBottom: 20,
    paddingHorizontal: 20,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: 'white',
  },
  content: {
    padding: 20,
  },
  filterContainer: {
    flexDirection: 'row',
    marginBottom: 20,
  },
  filterChip: {
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 20,
    backgroundColor: 'white',
    marginRight: 10,
    borderWidth: 1,
    borderColor: '#E0E0E0',
  },
  filterChipSelected: {
    backgroundColor: '#2196F3',
    borderColor: '#2196F3',
  },
  filterChipText: {
    fontSize: 14,
    color: '#757575',
  },
  filterChipTextSelected: {
    color: 'white',
    fontWeight: 'bold',
  },
  rideCard: {
    backgroundColor: 'white',
    borderRadius: 15,
    padding: 20,
    marginBottom: 15,
    elevation: 4,
  },
  rideHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15,
  },
  rideDate: {
    flex: 1,
  },
  dateText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
  },
  timeText: {
    fontSize: 14,
    color: '#757575',
  },
  statusBadge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 15,
  },
  statusText: {
    color: 'white',
    fontSize: 12,
    fontWeight: 'bold',
  },
  rideRoute: {
    marginBottom: 15,
  },
  routePoint: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 5,
  },
  routeText: {
    marginLeft: 10,
    fontSize: 16,
    color: '#333',
  },
  routeLine: {
    width: 2,
    height: 20,
    backgroundColor: '#E0E0E0',
    marginLeft: 8,
  },
  rideDetails: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 15,
  },
  detailItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  detailText: {
    marginLeft: 5,
    fontSize: 12,
    color: '#757575',
  },
  rideFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: 15,
    borderTopWidth: 1,
    borderTopColor: '#E0E0E0',
  },
  fareContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  fareLabel: {
    fontSize: 14,
    color: '#757575',
    marginRight: 5,
  },
  fareAmount: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2196F3',
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  ratingLabel: {
    fontSize: 12,
    color: '#757575',
    marginRight: 5,
  },
  starsContainer: {
    flexDirection: 'row',
  },
});

export default RideHistoryScreen;
