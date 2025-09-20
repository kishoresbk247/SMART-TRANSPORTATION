import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const TrackingScreen = ({ navigation }) => {
  const [rideStatus, setRideStatus] = useState('searching');
  const [driverInfo] = useState({
    name: 'John Doe',
    rating: 4.8,
    phone: '+1 234-567-8900',
    vehicle: 'Toyota Camry',
    plateNumber: 'ABC-123',
  });

  const getStatusColor = () => {
    switch (rideStatus) {
      case 'searching': return '#FF9800';
      case 'found': return '#2196F3';
      case 'arriving': return '#4CAF50';
      case 'started': return '#4CAF50';
      default: return '#757575';
    }
  };

  const getStatusText = () => {
    switch (rideStatus) {
      case 'searching': return 'Searching for drivers...';
      case 'found': return 'Driver found!';
      case 'arriving': return 'Driver arriving...';
      case 'started': return 'Ride in progress';
      default: return 'Unknown status';
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Track Your Ride</Text>
      </View>

      <View style={styles.content}>
        <View style={styles.statusContainer}>
          <View style={[styles.statusIndicator, { backgroundColor: getStatusColor() }]} />
          <Text style={styles.statusText}>{getStatusText()}</Text>
        </View>

        {rideStatus !== 'searching' && (
          <View style={styles.card}>
            <Text style={styles.cardTitle}>Driver Information</Text>
            <View style={styles.driverInfo}>
              <View style={styles.driverAvatar}>
                <Text style={styles.driverInitials}>
                  {driverInfo.name.split(' ').map(n => n[0]).join('')}
                </Text>
              </View>
              <View style={styles.driverDetails}>
                <Text style={styles.driverName}>{driverInfo.name}</Text>
                <View style={styles.driverRating}>
                  <Ionicons name="star" size={16} color="#FFD700" />
                  <Text style={styles.ratingText}>{driverInfo.rating}</Text>
                </View>
                <Text style={styles.vehicleInfo}>
                  {driverInfo.vehicle} • {driverInfo.plateNumber}
                </Text>
              </View>
            </View>
            
            <View style={styles.actionButtons}>
              <TouchableOpacity
                style={styles.actionButton}
                onPress={() => Alert.alert('Call Driver', `Call ${driverInfo.name}?`)}
              >
                <Ionicons name="call" size={20} color="white" />
                <Text style={styles.buttonText}> Call</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.actionButton, styles.cancelButton]}
                onPress={() => Alert.alert('Cancel Ride', 'Are you sure?')}
              >
                <Ionicons name="close" size={20} color="white" />
                <Text style={styles.buttonText}> Cancel</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}

        <View style={styles.mapPlaceholder}>
          <Ionicons name="map" size={60} color="#2196F3" />
          <Text style={styles.mapText}>Live Map View</Text>
          <Text style={styles.mapSubtext}>Real-time tracking will appear here</Text>
        </View>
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
  statusContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 20,
    padding: 20,
    backgroundColor: 'white',
    borderRadius: 15,
    elevation: 4,
  },
  statusIndicator: {
    width: 12,
    height: 12,
    borderRadius: 6,
    marginRight: 10,
  },
  statusText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },
  card: {
    backgroundColor: 'white',
    borderRadius: 15,
    padding: 20,
    marginBottom: 20,
    elevation: 4,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 15,
    color: '#333',
  },
  driverInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  driverAvatar: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#2196F3',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 15,
  },
  driverInitials: {
    fontSize: 20,
    fontWeight: 'bold',
    color: 'white',
  },
  driverDetails: {
    flex: 1,
  },
  driverName: {
    fontSize: 18,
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
    fontSize: 14,
    color: '#757575',
  },
  actionButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  actionButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#2196F3',
    paddingVertical: 12,
    borderRadius: 25,
    marginHorizontal: 5,
  },
  cancelButton: {
    backgroundColor: '#F44336',
  },
  buttonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
    marginLeft: 5,
  },
  mapPlaceholder: {
    backgroundColor: 'white',
    borderRadius: 15,
    padding: 40,
    alignItems: 'center',
    elevation: 4,
  },
  mapText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginTop: 15,
  },
  mapSubtext: {
    fontSize: 14,
    color: '#757575',
    marginTop: 5,
  },
});

export default TrackingScreen;

