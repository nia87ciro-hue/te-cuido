/**
 * Pantalla de Agregar Tarjeta (Mockup 7)
 */

import React, {useState} from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  SafeAreaView,
  ScrollView,
} from 'react-native';
import {MaterialIcons as Icon} from '@expo/vector-icons';

const AddCardScreen = ({navigation}) => {
  const [cardData, setCardData] = useState({
    cardHolder: 'John Doe',
    cardNumber: '000 000 000 00',
    expiryDate: '04/28',
    cvv: '',
  });

  const updateField = (field, value) => {
    setCardData(prev => ({...prev, [field]: value}));
  };

  const handleSave = () => {
    // TODO: Implementar lógica de guardado de tarjeta
    console.log('Guardar tarjeta:', cardData);
    navigation.goBack();
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Icon name="arrow-back" size={28} color="#333" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Agregar Tarjeta</Text>
        <Icon name="person" size={28} color="#333" />
      </View>

      <ScrollView style={styles.content}>
        {/* Visualización de tarjeta */}
        <View style={styles.cardPreview}>
          <View style={styles.card}>
            <Text style={styles.cardNumber}>{cardData.cardNumber}</Text>
            <Text style={styles.cardHolder}>{cardData.cardHolder}</Text>
            <Text style={styles.cardExpiry}>{cardData.expiryDate}</Text>
          </View>
        </View>

        {/* Formulario */}
        <View style={styles.form}>
          <View style={styles.inputContainer}>
            <Text style={styles.label}>Nombre del Suscriptor</Text>
            <TextInput
              style={styles.input}
              placeholder="John Doe"
              placeholderTextColor="#999"
              value={cardData.cardHolder}
              onChangeText={value => updateField('cardHolder', value)}
            />
          </View>

          <View style={styles.inputContainer}>
            <Text style={styles.label}>Número de tarjeta</Text>
            <TextInput
              style={styles.input}
              placeholder="000 000 000 00"
              placeholderTextColor="#999"
              value={cardData.cardNumber}
              onChangeText={value => updateField('cardNumber', value)}
              keyboardType="numeric"
            />
          </View>

          <View style={styles.row}>
            <View style={[styles.inputContainer, styles.halfWidth]}>
              <Text style={styles.label}>Fecha de Vencimiento</Text>
              <TextInput
                style={styles.input}
                placeholder="04/28"
                placeholderTextColor="#999"
                value={cardData.expiryDate}
                onChangeText={value => updateField('expiryDate', value)}
                keyboardType="numeric"
              />
            </View>

            <View style={[styles.inputContainer, styles.halfWidth]}>
              <Text style={styles.label}>CVV</Text>
              <TextInput
                style={styles.input}
                placeholder="123"
                placeholderTextColor="#999"
                value={cardData.cvv}
                onChangeText={value => updateField('cvv', value)}
                keyboardType="numeric"
                secureTextEntry
              />
            </View>
          </View>

          <TouchableOpacity style={styles.saveButton} onPress={handleSave}>
            <Text style={styles.saveButtonText}>Guardar Tarjeta</Text>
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
    padding: 20,
  },
  cardPreview: {
    alignItems: 'center',
    marginVertical: 30,
  },
  card: {
    width: '90%',
    height: 200,
    backgroundColor: '#2196F3',
    borderRadius: 15,
    padding: 20,
    justifyContent: 'space-between',
  },
  cardNumber: {
    fontSize: 20,
    color: '#ffffff',
    letterSpacing: 2,
    marginTop: 40,
  },
  cardHolder: {
    fontSize: 16,
    color: '#ffffff',
    marginBottom: 10,
  },
  cardExpiry: {
    fontSize: 14,
    color: '#ffffff',
  },
  form: {
    marginTop: 20,
  },
  inputContainer: {
    marginBottom: 20,
  },
  label: {
    fontSize: 14,
    color: '#333333',
    marginBottom: 8,
    fontWeight: '500',
  },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    paddingHorizontal: 15,
    paddingVertical: 12,
    fontSize: 16,
    backgroundColor: '#f9f9f9',
  },
  row: {
    flexDirection: 'row',
    gap: 15,
  },
  halfWidth: {
    flex: 1,
  },
  saveButton: {
    backgroundColor: '#2196F3',
    paddingVertical: 15,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 10,
  },
  saveButtonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '600',
  },
});

export default AddCardScreen;

