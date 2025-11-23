/**
 * Pantalla de Bienvenida (Mockup 1)
 * Primera pantalla que ve el usuario al abrir la app
 */

import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  SafeAreaView,
} from 'react-native';

const WelcomeScreen = ({navigation}) => {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        {/* Logo Te Cuido */}
        <View style={styles.logoContainer}>
          <View style={styles.logoIcon}>
            <Text style={styles.crossIcon}>+</Text>
            <Text style={styles.heartIcon}>♥</Text>
          </View>
          <Text style={styles.logoText}>Te Cuido</Text>
        </View>

        {/* Tagline */}
        <Text style={styles.tagline}>
          Encuentra cuidadores certificados que se adaptan a tus necesidades.
          Tu tranquilidad es nuestra prioridad.
        </Text>

        {/* Botones de acción */}
        <View style={styles.buttonContainer}>
          <TouchableOpacity
            style={styles.loginButton}
            onPress={() => navigation.navigate('Login')}>
            <Text style={styles.loginButtonText}>Iniciar Sesión</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.registerButton}
            onPress={() => navigation.navigate('Register')}>
            <Text style={styles.registerButtonText}>Registrarse</Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffff',
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 30,
  },
  logoContainer: {
    alignItems: 'center',
    marginBottom: 40,
  },
  logoIcon: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#20B2AA',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
    position: 'relative',
  },
  crossIcon: {
    fontSize: 40,
    color: '#ffffff',
    fontWeight: 'bold',
  },
  heartIcon: {
    position: 'absolute',
    fontSize: 30,
    color: '#ffffff',
  },
  logoText: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#333333',
    letterSpacing: 1,
  },
  tagline: {
    fontSize: 16,
    color: '#666666',
    textAlign: 'center',
    lineHeight: 24,
    marginBottom: 50,
    paddingHorizontal: 20,
  },
  buttonContainer: {
    width: '100%',
    gap: 15,
  },
  loginButton: {
    backgroundColor: '#2196F3',
    paddingVertical: 15,
    borderRadius: 8,
    alignItems: 'center',
  },
  loginButtonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '600',
  },
  registerButton: {
    backgroundColor: '#ffffff',
    paddingVertical: 15,
    borderRadius: 8,
    borderWidth: 2,
    borderColor: '#2196F3',
    alignItems: 'center',
  },
  registerButtonText: {
    color: '#2196F3',
    fontSize: 16,
    fontWeight: '600',
  },
});

export default WelcomeScreen;

