import React, { useEffect, useState } from 'react';
import { Dimensions, Image, ScrollView, StyleSheet, Text, View } from 'react-native';

const { height, width } = Dimensions.get('window');

export default function HomeScreen() {
  const [cargando, setCargando] = useState(true);

  useEffect(() => {
    // Simulamos el tiempo de carga para poder capturar el Splash Screen
    const timer = setTimeout(() => {
      setCargando(false);
    }, 3000);

    return () => clearTimeout(timer);
  }, []);

  // 1. PANTALLA DE BIENVENIDA (SPLASH SCREEN TRICOLOR POR SOFTWARE)
  if (cargando) {
    return (
      <View style={styles.splashContainer}>
        <Image
          source={require('../../assets/images/splash.png')} // Tu escudo local
          style={styles.splashImage}
          resizeMode="contain"
        />
      </View>
    );
  }

  // 2. PANTALLA DE INICIO (HOME SCREEN)
  return (
    <ScrollView contentContainerStyle={styles.scrollContainer}>
      <View style={styles.mainContainer}>
        {/* Contenedor del Escudo en Home */}
        <View style={styles.logoContainer}>
          <Image
            source={{ uri: 'https://upload.wikimedia.org/wikipedia/commons/thumb/e/e3/Escudo_de_la_Federaci%C3%B3n_Ecuatoriana_de_F%C3%BAtbol.svg/800px-Escudo_de_la_Federaci%C3%B3n_Ecuatoriana_de_F%C3%BAtbol.svg.png' }}
            style={styles.logo}
            resizeMode="contain"
          />
        </View>

        {/* Títulos Principales */}
        <Text style={styles.title}>Selección Ecuatoriana de Fútbol</Text>
        <Text style={styles.subtitle}>"La Tri"</Text>
        
        {/* Tarjeta de Información */}
        <View style={styles.card}>
          <Text style={styles.description}>
            La selección de fútbol de Ecuador representa al país en las competiciones oficiales. 
            Es controlada por la Federación Ecuatoriana de Fútbol (FEF) y compite a nivel internacional en la CONMEBOL.
          </Text>
          
          <Text style={styles.infoTitle}>Datos Generales:</Text>
          <Text style={styles.infoText}>• <Text style={styles.boldText}>Confederación:</Text> CONMEBOL</Text>
          <Text style={styles.infoText}>• <Text style={styles.boldText}>Estadio Local:</Text> Rodrigo Paz Delgado</Text>
          <Text style={styles.infoText}>• <Text style={styles.boldText}>Participaciones:</Text> 4 Mundiales (2002, 2006, 2014, 2022)</Text>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  // Estilos del Splash Screen
  splashContainer: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    width: width,
    height: height,
    backgroundColor: '#FFD100', // El amarillo que definiste
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 9999,
  },
  splashImage: {
    width: 200, // El ancho de 200px que pide tu app.json
    height: 200,
  },
  // Estilos del Home Screen
  scrollContainer: {
    flexGrow: 1,
    backgroundColor: '#002B5C', 
  },
  mainContainer: {
    alignItems: 'center',
    paddingVertical: 30,
    paddingHorizontal: 20,
  },
  logoContainer: {
    backgroundColor: '#ffffff',
    padding: 15,
    borderRadius: 100,
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 3,
    marginBottom: 20,
  },
  logo: {
    width: 120,
    height: 120,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#FFD100', 
    textAlign: 'center',
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 18,
    color: '#ED1C24', 
    fontWeight: '600',
    marginBottom: 25,
  },
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 20,
    width: '100%',
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.22,
    shadowRadius: 2.22,
  },
  description: {
    fontSize: 15,
    color: '#334155',
    textAlign: 'justify',
    marginBottom: 20,
    lineHeight: 22,
  },
  infoTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#002B5C',
    marginBottom: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#e2e8f0',
    paddingBottom: 6,
  },
  infoText: {
    fontSize: 14,
    color: '#475569',
    marginBottom: 8,
  },
  boldText: {
    fontWeight: 'bold',
    color: '#002B5C',
  }
});