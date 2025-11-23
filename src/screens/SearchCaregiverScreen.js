/**
 * Pantalla de Búsqueda de Cuidadores (Mockup 4)
 * Muestra lista de cuidadores disponibles en la zona
 */

import React, {useState} from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  FlatList,
  TouchableOpacity,
  Image,
  SafeAreaView,
} from 'react-native';
import {MaterialIcons as Icon} from '@expo/vector-icons';

// Datos de ejemplo basados en los mockups
const mockCaregivers = [
  {
    id: '1',
    name: 'Olivia Lopez',
    profession: 'Enfermera',
    rating: 3,
    photo: null,
  },
  {
    id: '2',
    name: 'Sophia Martinez',
    profession: 'Geriatra',
    rating: 3,
    photo: null,
  },
  {
    id: '3',
    name: 'Alexander Muñoz',
    profession: 'Fisioterapeuta',
    rating: 3,
    photo: null,
  },
  {
    id: '4',
    name: 'Jorge Perez',
    profession: 'Enfermero',
    rating: 3,
    photo: null,
  },
];

const SearchCaregiverScreen = ({navigation}) => {
  const [searchQuery, setSearchQuery] = useState('');

  const renderCaregiverItem = ({item}) => (
    <TouchableOpacity
      style={styles.caregiverCard}
      onPress={() =>
        navigation.navigate('CaregiverDetail', {caregiver: item})
      }>
      <View style={styles.caregiverInfo}>
        <View style={styles.avatar}>
          <Icon name="person" size={30} color="#999" />
        </View>
        <View style={styles.caregiverDetails}>
          <Text style={styles.caregiverName}>{item.name}</Text>
          <Text style={styles.caregiverProfession}>{item.profession}</Text>
          <View style={styles.ratingContainer}>
            {[...Array(5)].map((_, index) => (
              <Icon
                key={index}
                name="star"
                size={16}
                color={index < item.rating ? '#FFD700' : '#ddd'}
              />
            ))}
          </View>
        </View>
      </View>
      <Icon name="chevron-right" size={24} color="#999" />
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Icon name="menu" size={28} color="#333" />
        <Text style={styles.headerTitle}>Encontrar Cuidador</Text>
        <Icon name="notifications" size={28} color="#333" />
      </View>

      {/* Barra de búsqueda */}
      <View style={styles.searchContainer}>
        <Icon name="search" size={24} color="#999" style={styles.searchIcon} />
        <TextInput
          style={styles.searchInput}
          placeholder="Buscar"
          placeholderTextColor="#999"
          value={searchQuery}
          onChangeText={setSearchQuery}
        />
      </View>

      {/* Lista de cuidadores */}
      <View style={styles.listContainer}>
        <Text style={styles.sectionTitle}>Cuidadores en la zona</Text>
        <FlatList
          data={mockCaregivers}
          renderItem={renderCaregiverItem}
          keyExtractor={item => item.id}
          contentContainerStyle={styles.listContent}
        />
      </View>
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
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: 20,
    marginVertical: 15,
    paddingHorizontal: 15,
    backgroundColor: '#f9f9f9',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#ddd',
  },
  searchIcon: {
    marginRight: 10,
  },
  searchInput: {
    flex: 1,
    paddingVertical: 12,
    fontSize: 16,
    color: '#333',
  },
  listContainer: {
    flex: 1,
    paddingHorizontal: 20,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333333',
    marginBottom: 15,
  },
  listContent: {
    paddingBottom: 20,
  },
  caregiverCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  caregiverInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  avatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: '#f0f0f0',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 15,
  },
  caregiverDetails: {
    flex: 1,
  },
  caregiverName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333333',
    marginBottom: 4,
  },
  caregiverProfession: {
    fontSize: 14,
    color: '#666666',
    marginBottom: 4,
  },
  ratingContainer: {
    flexDirection: 'row',
    gap: 2,
  },
});

export default SearchCaregiverScreen;

