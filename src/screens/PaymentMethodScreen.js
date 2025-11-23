/**
 * Pantalla de Método de Pago (Mockup 7)
 */

import React, {useState} from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  SafeAreaView,
} from 'react-native';
import {MaterialIcons as Icon} from '@expo/vector-icons';

const PaymentMethodScreen = ({navigation}) => {
  const [selectedMethod, setSelectedMethod] = useState('card');

  const paymentMethods = [
    {id: 'card', label: 'Tarjeta Debito o Credito', option: 'Agregar nueva tarjeta'},
    {id: 'nequi', label: 'Nequi/Bancolombia'},
    {id: 'pse', label: 'PSE'},
  ];

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Icon name="arrow-back" size={28} color="#333" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Método de Pago</Text>
        <Icon name="person" size={28} color="#333" />
      </View>

      <ScrollView style={styles.content}>
        {paymentMethods.map(method => (
          <TouchableOpacity
            key={method.id}
            style={styles.methodCard}
            onPress={() => {
              setSelectedMethod(method.id);
              if (method.id === 'card') {
                navigation.navigate('AddCard');
              }
            }}>
            <View style={styles.methodContent}>
              <Icon
                name={
                  method.id === 'card'
                    ? 'credit-card'
                    : method.id === 'nequi'
                    ? 'account-balance-wallet'
                    : 'payment'
                }
                size={24}
                color="#333"
              />
              <View style={styles.methodInfo}>
                <Text style={styles.methodLabel}>{method.label}</Text>
                {method.option && (
                  <Text style={styles.methodOption}>{method.option}</Text>
                )}
              </View>
            </View>
            <Icon
              name={
                selectedMethod === method.id
                  ? 'radio-button-checked'
                  : 'radio-button-unchecked'
              }
              size={24}
              color={selectedMethod === method.id ? '#2196F3' : '#999'}
            />
          </TouchableOpacity>
        ))}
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
    padding: 20,
  },
  methodCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 20,
    backgroundColor: '#f9f9f9',
    borderRadius: 12,
    marginBottom: 15,
  },
  methodContent: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  methodInfo: {
    marginLeft: 15,
    flex: 1,
  },
  methodLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333333',
    marginBottom: 4,
  },
  methodOption: {
    fontSize: 14,
    color: '#666666',
  },
});

export default PaymentMethodScreen;

