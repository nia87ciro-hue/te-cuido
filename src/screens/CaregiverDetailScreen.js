/**
 * Pantalla de Información del Cuidador (Mockup - Información del cuidador)
 * Muestra el perfil detallado del cuidador seleccionado
 */

import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
} from 'react-native';
import {MaterialIcons as Icon} from '@expo/vector-icons';

const CaregiverDetailScreen = ({route, navigation}) => {
  const {caregiver} = route.params || {
    caregiver: {
      id: '1',
      name: 'Olivia Lopez',
      profession: 'Enfermera',
      age: 27,
      rating: 3,
    },
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Icon name="arrow-back" size={28} color="#333" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Información del Cuidador</Text>
        <Icon name="notifications" size={28} color="#333" />
      </View>

      <ScrollView style={styles.content}>
        {/* Perfil del cuidador */}
        <View style={styles.profileSection}>
          <View style={styles.avatar}>
            <Icon name="person" size={50} color="#999" />
          </View>
          <Text style={styles.caregiverName}>{caregiver.name}</Text>
          <Text style={styles.caregiverProfession}>{caregiver.profession}</Text>
          <Text style={styles.caregiverAge}>{caregiver.age} años</Text>
          <View style={styles.ratingContainer}>
            {[...Array(5)].map((_, index) => (
              <Icon
                key={index}
                name="star"
                size={20}
                color={index < caregiver.rating ? '#FFD700' : '#ddd'}
              />
            ))}
          </View>
        </View>

        {/* Sección Perfil */}
        <View style={styles.detailSection}>
          <Text style={styles.sectionTitle}>Perfil</Text>
          <Text style={styles.sectionText}>
            Profesional de la salud con experiencia en cuidado domiciliario.
            Especializada en atención a adultos mayores y pacientes con
            enfermedades crónicas. Comprometida con brindar atención de calidad
            y personalizada.
          </Text>
        </View>

        {/* Sección Experiencia */}
        <View style={styles.detailSection}>
          <Text style={styles.sectionTitle}>Experiencia</Text>
          <Text style={styles.sectionText}>
            Más de 5 años de experiencia en enfermería. Trabajó en hospitales y
            clínicas antes de dedicarse al cuidado domiciliario. Certificada en
            primeros auxilios y cuidados paliativos.
          </Text>
        </View>

        {/* Botón de acción */}
        <TouchableOpacity style={styles.contactButton}>
          <Text style={styles.contactButtonText}>Contactar</Text>
        </TouchableOpacity>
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
  caregiverName: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333333',
    marginBottom: 5,
  },
  caregiverProfession: {
    fontSize: 18,
    color: '#666666',
    marginBottom: 5,
  },
  caregiverAge: {
    fontSize: 16,
    color: '#999999',
    marginBottom: 10,
  },
  ratingContainer: {
    flexDirection: 'row',
    gap: 5,
  },
  detailSection: {
    marginTop: 25,
    paddingBottom: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333333',
    marginBottom: 10,
  },
  sectionText: {
    fontSize: 14,
    color: '#666666',
    lineHeight: 22,
  },
  contactButton: {
    backgroundColor: '#2196F3',
    paddingVertical: 15,
    borderRadius: 8,
    alignItems: 'center',
    marginVertical: 30,
  },
  contactButtonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '600',
  },
});

export default CaregiverDetailScreen;

