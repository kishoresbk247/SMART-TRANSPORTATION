import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
  Dimensions,
  Modal,
  FlatList,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const { width } = Dimensions.get('window');

const BookingScreen = ({ navigation }) => {
  const [pickupLocation, setPickupLocation] = useState('');
  const [destination, setDestination] = useState('');
  const [selectedVehicleType, setSelectedVehicleType] = useState('bike');
  const [estimatedFare, setEstimatedFare] = useState(0);
  const [showPickupModal, setShowPickupModal] = useState(false);
  const [showDestinationModal, setShowDestinationModal] = useState(false);

  const vehicleTypes = [
    { id: 'bike', name: 'Bike', icon: 'bicycle', price: 0.6 },
    { id: 'economy', name: 'Economy', icon: 'car', price: 1.0 },
    { id: 'comfort', name: 'Comfort', icon: 'car-sport', price: 1.3 },
    { id: 'premium', name: 'Premium', icon: 'diamond', price: 1.6 },
    { id: 'xl', name: 'XL', icon: 'bus', price: 1.8 },
  ];

  const popularLocations = [
    { id: 'airport', name: 'Delhi Airport', type: 'airport', icon: 'airplane' },
    { id: 'railway', name: 'New Delhi Railway Station', type: 'station', icon: 'train' },
    { id: 'metro', name: 'Rajiv Chowk Metro Station', type: 'station', icon: 'subway' },
    { id: 'mall', name: 'Select City Walk Mall', type: 'shopping', icon: 'storefront' },
    { id: 'hospital', name: 'AIIMS Hospital', type: 'medical', icon: 'medical' },
    { id: 'university', name: 'Delhi University', type: 'education', icon: 'school' },
    { id: 'park', name: 'India Gate', type: 'landmark', icon: 'location' },
    { id: 'market', name: 'Connaught Place', type: 'shopping', icon: 'storefront' },
    { id: 'hotel', name: 'Taj Palace Hotel', type: 'hotel', icon: 'bed' },
    { id: 'office', name: 'Cyber City Gurgaon', type: 'office', icon: 'business' },
  ];

  const handleLocationSelect = (location, type) => {
    if (type === 'pickup') {
      setPickupLocation(location.name);
      setShowPickupModal(false);
    } else {
      setDestination(location.name);
      setShowDestinationModal(false);
    }
  };

  const calculateFare = () => {
    if (!pickupLocation || !destination) return;
    
    const baseFare = 50; // ₹50 base fare
    const distance = Math.random() * 10 + 2;
    const vehicleMultiplier = vehicleTypes.find(v => v.id === selectedVehicleType)?.price || 1.0;
    const fare = (baseFare + distance * 25) * vehicleMultiplier; // ₹25 per km
    
    setEstimatedFare(fare.toFixed(0));
  };

  const handleBookRide = () => {
    if (!pickupLocation || !destination) {
      Alert.alert('Error', 'Please enter pickup and destination locations');
      return;
    }

    Alert.alert(
      'Confirm Booking',
      `Book ${vehicleTypes.find(v => v.id === selectedVehicleType)?.name} ride for ₹${estimatedFare}?`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Confirm',
          onPress: () => {
            Alert.alert('Success', 'Ride booked successfully! Driver will arrive in 5 minutes.');
            navigation.navigate('Tracking');
          },
        },
      ]
    );
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Book a Ride</Text>
      </View>

      <View style={styles.content}>
        {/* Location Input */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Where to?</Text>
          
          <TouchableOpacity 
            style={styles.inputContainer}
            onPress={() => setShowPickupModal(true)}
          >
            <Ionicons name="location" size={20} color="#4CAF50" />
            <Text style={pickupLocation ? styles.inputText : styles.inputPlaceholder}>
              {pickupLocation || 'Select Pickup Location'}
            </Text>
            <Ionicons name="chevron-down" size={20} color="#757575" />
          </TouchableOpacity>

          <TouchableOpacity 
            style={styles.inputContainer}
            onPress={() => setShowDestinationModal(true)}
          >
            <Ionicons name="flag" size={20} color="#FF6B6B" />
            <Text style={destination ? styles.inputText : styles.inputPlaceholder}>
              {destination || 'Select Destination'}
            </Text>
            <Ionicons name="chevron-down" size={20} color="#757575" />
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.calculateButton}
            onPress={calculateFare}
          >
            <Text style={styles.calculateButtonText}>Calculate Fare</Text>
          </TouchableOpacity>
        </View>

        {/* Vehicle Type Selection */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Choose Vehicle</Text>
          <View style={styles.vehicleGrid}>
            {vehicleTypes.map((vehicle) => (
              <TouchableOpacity
                key={vehicle.id}
                style={[
                  styles.vehicleOption,
                  selectedVehicleType === vehicle.id && styles.selectedVehicle,
                ]}
                onPress={() => setSelectedVehicleType(vehicle.id)}
              >
                <Ionicons 
                  name={vehicle.icon} 
                  size={24} 
                  color={selectedVehicleType === vehicle.id ? '#2196F3' : '#757575'} 
                />
                <Text style={[
                  styles.vehicleName,
                  selectedVehicleType === vehicle.id && styles.selectedVehicleText
                ]}>
                  {vehicle.name}
                </Text>
                <Text style={styles.vehiclePrice}>{vehicle.price}x</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Fare Summary */}
        {estimatedFare > 0 && (
          <View style={styles.card}>
            <Text style={styles.cardTitle}>Fare Summary</Text>
            <View style={styles.fareRow}>
              <Text style={styles.fareLabel}>Estimated Fare:</Text>
              <Text style={styles.fareAmount}>₹{estimatedFare}</Text>
            </View>
            <View style={styles.fareRow}>
              <Text style={styles.fareLabel}>Vehicle Type:</Text>
              <Text style={styles.fareAmount}>
                {vehicleTypes.find(v => v.id === selectedVehicleType)?.name}
              </Text>
            </View>
          </View>
        )}

        {/* Book Ride Button */}
        <TouchableOpacity
          style={[
            styles.bookButton,
            (!pickupLocation || !destination || estimatedFare === 0) && styles.bookButtonDisabled
          ]}
          onPress={handleBookRide}
          disabled={!pickupLocation || !destination || estimatedFare === 0}
        >
          <Text style={styles.bookButtonText}>Book Ride</Text>
        </TouchableOpacity>
      </View>

      {/* Pickup Location Modal */}
      <Modal
        visible={showPickupModal}
        animationType="slide"
        transparent={true}
        onRequestClose={() => setShowPickupModal(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Select Pickup Location</Text>
              <TouchableOpacity onPress={() => setShowPickupModal(false)}>
                <Ionicons name="close" size={24} color="#757575" />
              </TouchableOpacity>
            </View>
            <FlatList
              data={popularLocations}
              keyExtractor={(item) => item.id}
              renderItem={({ item }) => (
                <TouchableOpacity
                  style={styles.locationItem}
                  onPress={() => handleLocationSelect(item, 'pickup')}
                >
                  <Ionicons name={item.icon} size={24} color="#2196F3" />
                  <View style={styles.locationInfo}>
                    <Text style={styles.locationName}>{item.name}</Text>
                    <Text style={styles.locationType}>{item.type}</Text>
                  </View>
                </TouchableOpacity>
              )}
            />
          </View>
        </View>
      </Modal>

      {/* Destination Modal */}
      <Modal
        visible={showDestinationModal}
        animationType="slide"
        transparent={true}
        onRequestClose={() => setShowDestinationModal(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Select Destination</Text>
              <TouchableOpacity onPress={() => setShowDestinationModal(false)}>
                <Ionicons name="close" size={24} color="#757575" />
              </TouchableOpacity>
            </View>
            <FlatList
              data={popularLocations}
              keyExtractor={(item) => item.id}
              renderItem={({ item }) => (
                <TouchableOpacity
                  style={styles.locationItem}
                  onPress={() => handleLocationSelect(item, 'destination')}
                >
                  <Ionicons name={item.icon} size={24} color="#2196F3" />
                  <View style={styles.locationInfo}>
                    <Text style={styles.locationName}>{item.name}</Text>
                    <Text style={styles.locationType}>{item.type}</Text>
                  </View>
                </TouchableOpacity>
              )}
            />
          </View>
        </View>
      </Modal>
    </ScrollView>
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
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderWidth: 1,
    borderColor: '#E0E0E0',
    borderRadius: 10,
    marginBottom: 15,
    paddingHorizontal: 15,
    paddingVertical: 15,
    backgroundColor: '#F8F9FA',
  },
  inputPlaceholder: {
    marginLeft: 10,
    fontSize: 16,
    color: '#757575',
    flex: 1,
  },
  inputText: {
    marginLeft: 10,
    fontSize: 16,
    color: '#333',
    flex: 1,
  },
  calculateButton: {
    backgroundColor: '#2196F3',
    borderRadius: 25,
    paddingVertical: 12,
    alignItems: 'center',
    marginTop: 10,
  },
  calculateButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
  vehicleGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  vehicleOption: {
    width: (width - 60) / 2,
    alignItems: 'center',
    padding: 15,
    borderWidth: 1,
    borderColor: '#E0E0E0',
    borderRadius: 10,
    marginBottom: 10,
    backgroundColor: '#F8F9FA',
  },
  selectedVehicle: {
    borderColor: '#2196F3',
    backgroundColor: '#E3F2FD',
  },
  vehicleName: {
    fontSize: 14,
    fontWeight: '500',
    marginTop: 10,
    color: '#333',
  },
  selectedVehicleText: {
    color: '#2196F3',
  },
  vehiclePrice: {
    fontSize: 12,
    color: '#757575',
    marginTop: 5,
  },
  fareRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 8,
  },
  fareLabel: {
    fontSize: 16,
    color: '#757575',
  },
  fareAmount: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#2196F3',
  },
  bookButton: {
    backgroundColor: '#2196F3',
    borderRadius: 25,
    paddingVertical: 15,
    alignItems: 'center',
    marginTop: 20,
  },
  bookButtonDisabled: {
    backgroundColor: '#BDBDBD',
  },
  bookButtonText: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    backgroundColor: 'white',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    maxHeight: '70%',
    paddingBottom: 20,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#E0E0E0',
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },
  locationItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
  },
  locationInfo: {
    marginLeft: 15,
    flex: 1,
  },
  locationName: {
    fontSize: 16,
    fontWeight: '500',
    color: '#333',
  },
  locationType: {
    fontSize: 14,
    color: '#757575',
    marginTop: 2,
    textTransform: 'capitalize',
  },
});

export default BookingScreen;
