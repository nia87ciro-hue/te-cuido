/**
 * Pantalla Principal - Home (Mockup 3)
 * Muestra las opciones principales: Encontrar cuidadores, Monitoreo, Pagos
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

const HomeScreen = ({navigation}) => {
  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Icon name="menu" size={28} color="#333" />
        <Text style={styles.headerTitle}>Bienvenido</Text>
        <Icon name="notifications" size={28} color="#333" />
      </View>

      <ScrollView style={styles.content}>
        {/* Logo y Branding */}
        <View style={styles.brandingContainer}>
          <View style={styles.logoIcon}>
            <Text style={styles.crossIcon}>+</Text>
            <Text style={styles.heartIcon}>♥</Text>
          </View>
          <Text style={styles.brandingText}>Te Cuido</Text>
        </View>

        {/* Sección: Conéctate con cuidadores */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>
            Conéctate con cuidadores de confianza hoy
          </Text>
          <Text style={styles.sectionDescription}>
            Encuentra profesionales certificados que se adaptan a las necesidades
            de tu ser querido. Búsqueda rápida y segura.
          </Text>
          <View style={styles.buttonRow}>
            <TouchableOpacity
              style={styles.primaryButton}
              onPress={() => navigation.navigate('Search')}>
              <Text style={styles.primaryButtonText}>Encontrar</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.secondaryButton}>
              <Text style={styles.secondaryButtonText}>Soy</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Sección: Monitoreo en tiempo real */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Monitoreo en tiempo real</Text>
          <Text style={styles.sectionDescription}>
            Mantente informado sobre el estado de tu ser querido con
            actualizaciones en tiempo real durante el servicio.
          </Text>
          <TouchableOpacity style={styles.searchButton}>
            <Text style={styles.searchButtonText}>Buscar</Text>
          </TouchableOpacity>
        </View>

        {/* Sección: Pagos Seguros */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Pagos Seguros</Text>
          <Text style={styles.sectionDescription}>
            Realiza pagos de forma segura y rápida. Múltiples métodos de pago
            disponibles.
          </Text>
          <TouchableOpacity style={styles.payButton}>
            <Text style={styles.payButtonText}>Pagar</Text>
          </TouchableOpacity>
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
  content: {
    flex: 1,
    paddingHorizontal: 20,
  },
  brandingContainer: {
    alignItems: 'center',
    marginVertical: 30,
  },
  logoIcon: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#20B2AA',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 15,
    position: 'relative',
  },
  crossIcon: {
    fontSize: 32,
    color: '#ffffff',
    fontWeight: 'bold',
  },
  heartIcon: {
    position: 'absolute',
    fontSize: 24,
    color: '#ffffff',
  },
  brandingText: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333333',
  },
  section: {
    marginBottom: 30,
    padding: 20,
    backgroundColor: '#f9f9f9',
    borderRadius: 12,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333333',
    marginBottom: 10,
  },
  sectionDescription: {
    fontSize: 14,
    color: '#666666',
    lineHeight: 20,
    marginBottom: 15,
  },
  buttonRow: {
    flexDirection: 'row',
    gap: 10,
  },
  primaryButton: {
    flex: 1,
    backgroundColor: '#2196F3',
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  primaryButtonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '600',
  },
  secondaryButton: {
    flex: 1,
    backgroundColor: '#ffffff',
    paddingVertical: 12,
    borderRadius: 8,
    borderWidth: 2,
    borderColor: '#2196F3',
    alignItems: 'center',
  },
  secondaryButtonText: {
    color: '#2196F3',
    fontSize: 16,
    fontWeight: '600',
  },
  searchButton: {
    backgroundColor: '#20B2AA',
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  searchButtonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '600',
  },
  payButton: {
    backgroundColor: '#4CAF50',
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  payButtonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '600',
  },
});

export default HomeScreen;

