import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  StatusBar,
  ScrollView,
} from 'react-native';
import FontAwesome5 from '@expo/vector-icons/FontAwesome5';
import FontAwesome from '@expo/vector-icons/FontAwesome';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function Home(){
  const handleNavigation = (screen: string) => {
    console.log(`Navigate to ${screen}`);
    // Add navigation logic here
  };

  const handleProfilePress = () => {
    console.log('Profile pressed');
    // Add profile navigation logic here
  };

  const menuItems = [
    { id: 1, title: 'Appointments', icon: 'calendar-alt', screen: 'Appointments' },
    { id: 2, title: 'Patients', icon: 'user-alt', screen: 'Patients' },
    { id: 3, title: 'Billing', icon: 'calendar-minus', screen: 'Billing' },
    { id: 4, title: 'Messages', icon: 'envelope', screen: 'Messages' },
  ];

  const bottomTabs = [
    { id: 1, title: 'Home', icon: 'home', active: true },
    { id: 2, title: 'Appointments', icon: 'calendar-alt', active: false },
    { id: 3, title: 'Patients', icon: 'user-alt', active: false },
    { id: 4, title: 'Settings', icon: 'cog', active: false },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#1e3a8a" />
      
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.appName}>ClinicPro</Text>
        <TouchableOpacity onPress={handleProfilePress} style={styles.profileButton}>
          <FontAwesome5 name="user-circle" size={32} color="#ffffff" />
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Welcome Section */}
          <View style={styles.welcomeContent}>
            <Text style={styles.welcomeText}>Welcome, Dr. John</Text>
            <View style={styles.handWave}>
              <Text style={styles.handEmoji}>👋</Text>
            </View>
          </View>

        {/* Menu Grid */}
        <View style={styles.menuGrid}>
          {menuItems.map((item) => (
            <TouchableOpacity
              key={item.id}
              style={styles.menuItem}
              onPress={() => handleNavigation(item.screen)}
            >
              <View style={styles.menuIconContainer}>
                <FontAwesome5 name={item.icon} size={32} color="#1f2937" />
              </View>
              <Text style={styles.menuItemText}>{item.title}</Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Today's Snapshot */}
        <View style={styles.snapshotSection}>
          <Text style={styles.snapshotTitle}>Today&apos;s Snapshot:</Text>
          <View style={styles.snapshotList}>
            <View style={styles.snapshotItem}>
              <View style={styles.bulletPoint} />
              <Text style={styles.snapshotText}>3 appointments today</Text>
            </View>
            <View style={styles.snapshotItem}>
              <View style={styles.bulletPoint} />
              <Text style={styles.snapshotText}>2 Pending invoices</Text>
            </View>
          </View>
        </View>
      </ScrollView>

      {/* Bottom Navigation */}
      <View style={styles.bottomNav}>
        {bottomTabs.map((tab) => (
          <TouchableOpacity
            key={tab.id}
            style={[styles.bottomNavItem, tab.active && styles.activeNavItem]}
            onPress={() => handleNavigation(tab.title)}
          >
            {tab.title.toLowerCase() === 'settings' ? (
              <FontAwesome
                name={tab.icon as any}
                size={24}
                color={tab.active ? '#FFF' : '#000'}
              />
            ) : (
              <FontAwesome5
                name={tab.icon as any}
                size={24}
                color={tab.active ? '#FFF' : '#000'}
              />
            )}
            <Text
              style={[
                styles.bottomNavText,
                tab.active && styles.activeNavText
              ]}
            >
              {tab.title}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'transparent',
  },
  header: {
    backgroundColor: '#03045E',
    paddingHorizontal: 20,
    paddingVertical: 15,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  appName: {
    color: '#ffffff',
    fontSize: 24,
    fontWeight: '600',
  },
  profileButton: {
    padding: 4,
  },
  content: {
    flex: 1,
  },
  welcomeSection: {
    marginHorizontal: 20,
    marginTop: 20,
    borderRadius: 16,
    padding: 20,
  },
  welcomeContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  welcomeText: {
    color: '#1f2937',
    fontSize: 20,
    fontWeight: '600',
  },
  handWave: {
    backgroundColor: 'rgba(255, 255, 255, 0.3)',
    borderRadius: 20,
    padding: 8,
  },
  handEmoji: {
    fontSize: 24,
  },
  menuGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: 20,
    marginTop: 30,
    justifyContent: 'space-between',
  },
  menuItem: {
    backgroundColor: '#00D0FF',
    borderRadius: 20,
    padding: 20,
    width: '47%',
    marginBottom: 16,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  menuIconContainer: {
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    borderRadius: 12,
    padding: 12,
    marginBottom: 8,
  },
  menuItemText: {
    color: '#1f2937',
    fontSize: 16,
    fontWeight: '600',
    textAlign: 'center',
  },
  snapshotSection: {
    paddingHorizontal: 20,
    marginTop: 30,
    marginBottom: 20,
  },
  snapshotTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1f2937',
    marginBottom: 16,
  },
  snapshotList: {
    backgroundColor: 'transparent',
    padding: 16,
  },
  snapshotItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  bulletPoint: {
    width: 6,
    height: 6,
    backgroundColor: '#000',
    borderRadius: 3,
    marginRight: 12,
  },
  snapshotText: {
    fontSize: 16,
    color: '#000',
  },
  bottomNav: {
    backgroundColor: '#0077B6',
    flexDirection: 'row',
    paddingVertical: 8,
    paddingHorizontal: 8,
  },
  bottomNavItem: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 8,
    borderRadius: 8,
  },
  activeNavItem: {
    backgroundColor:"transparent" ,
  },
  bottomNavText: {
    fontSize: 12,
    color: '#000',
    marginTop: 4,
    fontWeight: '500',
  },
  activeNavText: {
    color: '#ffffff',
    fontWeight: '600',
  },
});
