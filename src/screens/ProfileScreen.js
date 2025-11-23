/**
 * Pantalla de Perfil (Mockup - Perfil Cuidador)
 */

import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  SafeAreaView,
} from 'react-native';
import {MaterialIcons as Icon} from '@expo/vector-icons';

const ProfileScreen = ({navigation}) => {
  const menuItems = [
    {id: '1', icon: 'person', label: 'Perfil', screen: 'MyProfile'},
    {id: '2', icon: 'credit-card', label: 'Métodos de Pago', screen: 'PaymentMethod'},
    {id: '3', icon: 'privacy-tip', label: 'Políticas de Privacidad', screen: 'Privacy'},
    {id: '4', icon: 'settings', label: 'Configuración', screen: 'Settings'},
    {id: '5', icon: 'help', label: 'Ayuda', screen: 'Help'},
    {id: '6', icon: 'logout', label: 'Cerrar Sesión', screen: 'Logout'},
  ];

  const handleMenuItemPress = (item) => {
    if (item.screen === 'Logout') {
      // TODO: Implementar logout
      navigation.replace('Welcome');
    } else if (item.screen) {
      navigation.navigate(item.screen);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Icon name="menu" size={28} color="#333" />
        <Text style={styles.headerTitle}>Perfil</Text>
        <View style={styles.headerRight}>
          <Icon name="notifications" size={28} color="#333" />
          <Icon name="settings" size={28} color="#333" style={styles.settingsIcon} />
        </View>
      </View>

      <ScrollView style={styles.content}>
        {/* Perfil del usuario */}
        <View style={styles.profileSection}>
          <View style={styles.avatar}>
            <Icon name="person" size={50} color="#999" />
          </View>
          <Text style={styles.userName}>Olivia Lopez</Text>
        </View>

        {/* Menú de opciones */}
        <View style={styles.menuContainer}>
          {menuItems.map(item => (
            <TouchableOpacity
              key={item.id}
              style={styles.menuItem}
              onPress={() => handleMenuItemPress(item)}>
              <Icon name={item.icon} size={24} color="#333" />
              <Text style={styles.menuItemText}>{item.label}</Text>
              <Icon name="chevron-right" size={24} color="#999" />
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffff',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333333',
  },
  headerRight: {
    flexDirection: 'row',
    gap: 15,
  },
  settingsIcon: {
    marginLeft: 0,
  },
  content: {
    flex: 1,
  },
  profileSection: {
    alignItems: 'center',
    paddingVertical: 30,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: '#f0f0f0',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 15,
  },
  userName: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333333',
  },
  menuContainer: {
    paddingVertical: 10,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  menuItemText: {
    flex: 1,
    fontSize: 16,
    color: '#333333',
    marginLeft: 15,
  },
});

export default ProfileScreen;

