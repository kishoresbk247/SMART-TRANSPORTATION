import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Switch, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const SettingsScreen = ({ navigation }) => {
  const [settings, setSettings] = useState({
    notifications: true,
    locationServices: true,
    darkMode: false,
    autoAccept: false,
    shareLocation: true,
  });

  const handleSettingChange = (key, value) => {
    setSettings(prev => ({ ...prev, [key]: value }));
  };

  const settingsSections = [
    {
      title: 'Account',
      items: [
        {
          id: 'profile',
          title: 'Edit Profile',
          icon: 'person',
          onPress: () => Alert.alert('Edit Profile', 'Profile editing coming soon!'),
        },
        {
          id: 'privacy',
          title: 'Privacy Settings',
          icon: 'shield-checkmark',
          onPress: () => Alert.alert('Privacy', 'Privacy settings coming soon!'),
        },
        {
          id: 'security',
          title: 'Security',
          icon: 'lock-closed',
          onPress: () => Alert.alert('Security', 'Security settings coming soon!'),
        },
      ],
    },
    {
      title: 'Preferences',
      items: [
        {
          id: 'notifications',
          title: 'Push Notifications',
          icon: 'notifications',
          type: 'switch',
          value: settings.notifications,
          onPress: (value) => handleSettingChange('notifications', value),
        },
        {
          id: 'locationServices',
          title: 'Location Services',
          icon: 'location',
          type: 'switch',
          value: settings.locationServices,
          onPress: (value) => handleSettingChange('locationServices', value),
        },
        {
          id: 'darkMode',
          title: 'Dark Mode',
          icon: 'moon',
          type: 'switch',
          value: settings.darkMode,
          onPress: (value) => handleSettingChange('darkMode', value),
        },
        {
          id: 'autoAccept',
          title: 'Auto Accept Rides',
          icon: 'checkmark-circle',
          type: 'switch',
          value: settings.autoAccept,
          onPress: (value) => handleSettingChange('autoAccept', value),
        },
        {
          id: 'shareLocation',
          title: 'Share Location',
          icon: 'share',
          type: 'switch',
          value: settings.shareLocation,
          onPress: (value) => handleSettingChange('shareLocation', value),
        },
      ],
    },
    {
      title: 'Support',
      items: [
        {
          id: 'help',
          title: 'Help Center',
          icon: 'help-circle',
          onPress: () => Alert.alert('Help', 'Help center coming soon!'),
        },
        {
          id: 'contact',
          title: 'Contact Support',
          icon: 'mail',
          onPress: () => Alert.alert('Contact', 'Contact support coming soon!'),
        },
        {
          id: 'feedback',
          title: 'Send Feedback',
          icon: 'chatbubble',
          onPress: () => Alert.alert('Feedback', 'Feedback form coming soon!'),
        },
      ],
    },
    {
      title: 'About',
      items: [
        {
          id: 'terms',
          title: 'Terms of Service',
          icon: 'document-text',
          onPress: () => Alert.alert('Terms', 'Terms of service coming soon!'),
        },
        {
          id: 'privacyPolicy',
          title: 'Privacy Policy',
          icon: 'shield',
          onPress: () => Alert.alert('Privacy Policy', 'Privacy policy coming soon!'),
        },
        {
          id: 'version',
          title: 'App Version',
          icon: 'information-circle',
          subtitle: '1.0.0',
          onPress: () => Alert.alert('Version', 'Smart Transport App v1.0.0'),
        },
      ],
    },
  ];

  const renderSettingItem = (item) => {
    if (item.type === 'switch') {
      return (
        <View style={styles.settingItem}>
          <View style={styles.settingInfo}>
            <Ionicons name={item.icon} size={24} color="#2196F3" />
            <View style={styles.settingDetails}>
              <Text style={styles.settingTitle}>{item.title}</Text>
              {item.subtitle && (
                <Text style={styles.settingSubtitle}>{item.subtitle}</Text>
              )}
            </View>
          </View>
          <Switch
            value={item.value}
            onValueChange={item.onPress}
            trackColor={{ false: '#E0E0E0', true: '#81C784' }}
            thumbColor={item.value ? '#2196F3' : '#F4F3F4'}
          />
        </View>
      );
    }

    return (
      <TouchableOpacity style={styles.settingItem} onPress={item.onPress}>
        <View style={styles.settingInfo}>
          <Ionicons name={item.icon} size={24} color="#2196F3" />
          <View style={styles.settingDetails}>
            <Text style={styles.settingTitle}>{item.title}</Text>
            {item.subtitle && (
              <Text style={styles.settingSubtitle}>{item.subtitle}</Text>
            )}
          </View>
        </View>
        <Ionicons name="chevron-forward" size={20} color="#757575" />
      </TouchableOpacity>
    );
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Settings</Text>
      </View>

      <ScrollView style={styles.content}>
        {settingsSections.map((section, sectionIndex) => (
          <View key={sectionIndex} style={styles.section}>
            <Text style={styles.sectionTitle}>{section.title}</Text>
            <View style={styles.sectionCard}>
              {section.items.map((item, itemIndex) => (
                <View key={item.id}>
                  {renderSettingItem(item)}
                  {itemIndex < section.items.length - 1 && (
                    <View style={styles.separator} />
                  )}
                </View>
              ))}
            </View>
          </View>
        ))}

        {/* App Info */}
        <View style={styles.section}>
          <View style={styles.appInfoCard}>
            <View style={styles.appLogo}>
              <Ionicons name="car" size={40} color="#2196F3" />
            </View>
            <View style={styles.appDetails}>
              <Text style={styles.appName}>Smart Transport</Text>
              <Text style={styles.appVersion}>Version 1.0.0</Text>
              <Text style={styles.appDescription}>
                Your reliable transportation companion
              </Text>
            </View>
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
  section: {
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#757575',
    marginBottom: 10,
    marginLeft: 5,
  },
  sectionCard: {
    backgroundColor: 'white',
    borderRadius: 15,
    elevation: 4,
  },
  settingItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 15,
  },
  settingInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  settingDetails: {
    marginLeft: 15,
    flex: 1,
  },
  settingTitle: {
    fontSize: 16,
    color: '#333',
    fontWeight: '500',
  },
  settingSubtitle: {
    fontSize: 14,
    color: '#757575',
    marginTop: 2,
  },
  separator: {
    height: 1,
    backgroundColor: '#E0E0E0',
    marginLeft: 60,
  },
  appInfoCard: {
    backgroundColor: 'white',
    borderRadius: 15,
    padding: 20,
    alignItems: 'center',
    elevation: 4,
  },
  appLogo: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#E3F2FD',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 15,
  },
  appDetails: {
    alignItems: 'center',
  },
  appName: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 5,
  },
  appVersion: {
    fontSize: 14,
    color: '#757575',
    marginBottom: 5,
  },
  appDescription: {
    fontSize: 14,
    color: '#757575',
    textAlign: 'center',
  },
});

export default SettingsScreen;

