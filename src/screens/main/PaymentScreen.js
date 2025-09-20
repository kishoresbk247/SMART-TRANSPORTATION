import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const PaymentScreen = ({ navigation }) => {
  const [selectedPaymentMethod, setSelectedPaymentMethod] = useState('card');
  const [paymentMethods] = useState([
    {
      id: 'card',
      name: 'Credit/Debit Card',
      icon: 'card',
      details: '**** **** **** 1234',
      type: 'Visa',
    },
    {
      id: 'wallet',
      name: 'Digital Wallet',
      icon: 'wallet',
      details: 'PayPal',
      type: 'PayPal',
    },
    {
      id: 'cash',
      name: 'Cash',
      icon: 'cash',
      details: 'Pay in cash',
      type: 'Cash',
    },
  ]);

  const [transactions] = useState([
    {
      id: 1,
      date: '2023-12-15',
      amount: 1295,
      type: 'ride',
      description: 'Ride to JFK Airport',
      status: 'completed',
    },
    {
      id: 2,
      date: '2023-12-14',
      amount: 730,
      type: 'ride',
      description: 'Ride to Office',
      status: 'completed',
    },
    {
      id: 3,
      date: '2023-12-12',
      amount: 2000,
      type: 'topup',
      description: 'Wallet Top-up',
      status: 'completed',
    },
  ]);

  const handleAddPaymentMethod = () => {
    Alert.alert('Add Payment Method', 'Payment method addition coming soon!');
  };

  const handleEditPaymentMethod = (method) => {
    Alert.alert('Edit Payment Method', `Edit ${method.name} coming soon!`);
  };

  const getTransactionIcon = (type) => {
    switch (type) {
      case 'ride': return 'car';
      case 'topup': return 'add-circle';
      case 'refund': return 'arrow-back-circle';
      default: return 'card';
    }
  };

  const getTransactionColor = (type) => {
    switch (type) {
      case 'ride': return '#2196F3';
      case 'topup': return '#4CAF50';
      case 'refund': return '#FF9800';
      default: return '#757575';
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Payment</Text>
      </View>

      <ScrollView style={styles.content}>
        {/* Payment Methods */}
        <View style={styles.card}>
          <View style={styles.cardHeader}>
            <Text style={styles.cardTitle}>Payment Methods</Text>
            <TouchableOpacity
              style={styles.addButton}
              onPress={handleAddPaymentMethod}
            >
              <Ionicons name="add" size={20} color="#2196F3" />
              <Text style={styles.addButtonText}>Add</Text>
            </TouchableOpacity>
          </View>

          {paymentMethods.map((method) => (
            <TouchableOpacity
              key={method.id}
              style={[
                styles.paymentMethodItem,
                selectedPaymentMethod === method.id && styles.selectedPaymentMethod,
              ]}
              onPress={() => setSelectedPaymentMethod(method.id)}
            >
              <View style={styles.paymentMethodInfo}>
                <Ionicons name={method.icon} size={24} color="#2196F3" />
                <View style={styles.paymentMethodDetails}>
                  <Text style={styles.paymentMethodName}>{method.name}</Text>
                  <Text style={styles.paymentMethodDetails}>{method.details}</Text>
                </View>
              </View>
              <View style={styles.paymentMethodActions}>
                <TouchableOpacity
                  style={styles.editButton}
                  onPress={() => handleEditPaymentMethod(method)}
                >
                  <Ionicons name="create" size={20} color="#757575" />
                </TouchableOpacity>
                <View style={styles.radioButton}>
                  <Ionicons
                    name={selectedPaymentMethod === method.id ? 'radio-button-on' : 'radio-button-off'}
                    size={20}
                    color={selectedPaymentMethod === method.id ? '#2196F3' : '#757575'}
                  />
                </View>
              </View>
            </TouchableOpacity>
          ))}
        </View>

        {/* Transaction History */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Recent Transactions</Text>
          {transactions.map((transaction) => (
            <View key={transaction.id} style={styles.transactionItem}>
              <View style={styles.transactionIcon}>
                <Ionicons
                  name={getTransactionIcon(transaction.type)}
                  size={24}
                  color={getTransactionColor(transaction.type)}
                />
              </View>
              <View style={styles.transactionDetails}>
                <Text style={styles.transactionDescription}>{transaction.description}</Text>
                <Text style={styles.transactionDate}>{transaction.date}</Text>
              </View>
              <View style={styles.transactionAmount}>
                <Text style={[
                  styles.amountText,
                  { color: transaction.type === 'topup' ? '#4CAF50' : '#333' }
                ]}>
                  {transaction.type === 'topup' ? '+' : '-'}₹{transaction.amount.toLocaleString()}
                </Text>
                <View style={[
                  styles.statusBadge,
                  { backgroundColor: transaction.status === 'completed' ? '#4CAF50' : '#FF9800' }
                ]}>
                  <Text style={styles.statusText}>
                    {transaction.status.charAt(0).toUpperCase() + transaction.status.slice(1)}
                  </Text>
                </View>
              </View>
            </View>
          ))}
        </View>

        {/* Wallet Balance */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Wallet Balance</Text>
          <View style={styles.balanceContainer}>
            <Text style={styles.balanceAmount}>₹3,780</Text>
            <TouchableOpacity style={styles.topUpButton}>
              <Ionicons name="add" size={20} color="white" />
              <Text style={styles.topUpButtonText}>Top Up</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Promotions */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Payment Promotions</Text>
          <View style={styles.promotionItem}>
            <View style={styles.promotionIcon}>
              <Ionicons name="gift" size={24} color="#FF6B6B" />
            </View>
            <View style={styles.promotionContent}>
              <Text style={styles.promotionTitle}>First Ride Free</Text>
              <Text style={styles.promotionDescription}>Get your first ride free up to ₹800</Text>
            </View>
            <TouchableOpacity style={styles.promotionButton}>
              <Text style={styles.promotionButtonText}>Use</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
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
  card: {
    backgroundColor: 'white',
    borderRadius: 15,
    padding: 20,
    marginBottom: 20,
    elevation: 4,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },
  addButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 15,
    backgroundColor: '#E3F2FD',
  },
  addButtonText: {
    color: '#2196F3',
    fontSize: 14,
    fontWeight: '500',
    marginLeft: 5,
  },
  paymentMethodItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#E0E0E0',
  },
  selectedPaymentMethod: {
    backgroundColor: '#E3F2FD',
    borderRadius: 10,
    marginHorizontal: -10,
    paddingHorizontal: 10,
  },
  paymentMethodInfo: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
  },
  paymentMethodDetails: {
    marginLeft: 15,
  },
  paymentMethodName: {
    fontSize: 16,
    fontWeight: '500',
    color: '#333',
  },
  paymentMethodDetails: {
    fontSize: 14,
    color: '#757575',
    marginTop: 2,
  },
  paymentMethodActions: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  editButton: {
    padding: 5,
    marginRight: 10,
  },
  radioButton: {
    padding: 5,
  },
  transactionItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#E0E0E0',
  },
  transactionIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#F8F9FA',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 15,
  },
  transactionDetails: {
    flex: 1,
  },
  transactionDescription: {
    fontSize: 16,
    fontWeight: '500',
    color: '#333',
  },
  transactionDate: {
    fontSize: 14,
    color: '#757575',
    marginTop: 2,
  },
  transactionAmount: {
    alignItems: 'flex-end',
  },
  amountText: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  statusBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 10,
    marginTop: 5,
  },
  statusText: {
    color: 'white',
    fontSize: 10,
    fontWeight: 'bold',
  },
  balanceContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 15,
  },
  balanceAmount: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#2196F3',
  },
  topUpButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#2196F3',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 20,
  },
  topUpButtonText: {
    color: 'white',
    fontSize: 14,
    fontWeight: 'bold',
    marginLeft: 5,
  },
  promotionItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 15,
    backgroundColor: '#FFF3E0',
    borderRadius: 10,
    paddingHorizontal: 15,
  },
  promotionIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#FF6B6B',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 15,
  },
  promotionContent: {
    flex: 1,
  },
  promotionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
  },
  promotionDescription: {
    fontSize: 14,
    color: '#757575',
    marginTop: 2,
  },
  promotionButton: {
    backgroundColor: '#FF6B6B',
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 15,
  },
  promotionButtonText: {
    color: 'white',
    fontSize: 12,
    fontWeight: 'bold',
  },
});

export default PaymentScreen;
