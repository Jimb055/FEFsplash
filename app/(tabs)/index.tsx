import { useRouter } from 'expo-router';
import React, { useEffect, useState } from 'react';
import { Dimensions, Image, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

const { height, width } = Dimensions.get('window');

export default function HomeScreen() {
  const router = useRouter();
  const [cargando, setCargando] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setCargando(false);
    }, 3000); 

    return () => clearTimeout(timer);
  }, []);

  if (cargando) {
    return (
      <View style={styles.splashContainer}>
        <Image
          source={require('../../assets/images/splash.png')}
          style={styles.splashImage}
          resizeMode="contain"
        />
      </View>
    );
  }

  return (
    <ScrollView contentContainerStyle={styles.scrollContainer}>
      <View style={styles.mainContainer}>
        
        {/* Cabecera Principal */}
        <View style={styles.logoContainer}>
          <Image
            source={{ uri: 'https://upload.wikimedia.org/wikipedia/commons/thumb/e/e3/Escudo_de_la_Federaci%C3%B3n_Ecuatoriana_de_F%C3%BAtbol.svg/800px-Escudo_de_la_Federaci%C3%B3n_Ecuatoriana_de_F%C3%BAtbol.svg.png' }}
            style={styles.logo}
            resizeMode="contain"
          />
        </View>

        <Text style={styles.title}>Selección Ecuatoriana de Fútbol</Text>
        <Text style={styles.subtitle}>🏆 MUNDIAL 2026 - ¡FALTAN 5 DÍAS PARA EL DEBUT!</Text>
        
        {/* Sección 1: Calendario Fase de Grupos - Grupo E */}
        <Text style={styles.sectionHeader}>📅 FIXTURE OFICIAL - GRUPO E</Text>
        
        {/* Partido 1 - Costa de Marfil */}
        <TouchableOpacity 
          style={styles.cardMatch}
          onPress={() => router.push({ pathname: '/partido', params: { rival: 'Costa de Marfil', fecha: '14 de junio', estadio: 'Lincoln Financial Field', ciudad: 'Filadelfia', hora: '19:00 (UTC-4)' } })}
        >
          <View style={styles.matchBadge}><Text style={styles.matchBadgeText}>Debut - Fecha 1</Text></View>
          <View style={styles.matchRow}>
            <Text style={styles.teamText}>Costa de Marfil 🇨🇮</Text>
            <Text style={styles.vsText}>VS</Text>
            <Text style={styles.teamText}>Ecuador 🇪🇨</Text>
          </View>
          <Text style={styles.matchDate}>14 de Junio | Filadelfia</Text>
        </TouchableOpacity>

        {/* Partido 2 - Curazao */}
        <TouchableOpacity 
          style={[styles.cardMatch, { borderLeftColor: '#002B5C' }]}
          onPress={() => router.push({ pathname: '/partido', params: { rival: 'Curazao', fecha: '20 de junio', estadio: 'Arrowhead Stadium', ciudad: 'Kansas City', hora: '19:00 (UTC-5)' } })}
        >
          <View style={styles.matchBadgeBlue}><Text style={styles.matchBadgeText}>Fecha 2</Text></View>
          <View style={styles.matchRow}>
            <Text style={styles.teamText}>Ecuador 🇪🇨</Text>
            <Text style={styles.vsText}>VS</Text>
            <Text style={styles.teamText}>Curazao 🇨🇺</Text>
          </View>
          <Text style={styles.matchDate}>20 de Junio | Kansas City</Text>
        </TouchableOpacity>

        {/* Partido 3 - Alemania */}
        <TouchableOpacity 
          style={[styles.cardMatch, { borderLeftColor: '#ED1C24' }]}
          onPress={() => router.push({ pathname: '/partido', params: { rival: 'Alemania', fecha: '25 de junio', estadio: 'MetLife Stadium', ciudad: 'Nueva York / Nueva Jersey', hora: '16:00 (UTC-4)' } })}
        >
          <View style={styles.matchBadgeRed}><Text style={styles.matchBadgeText}>Cierre - Fecha 3</Text></View>
          <View style={styles.matchRow}>
            <Text style={styles.teamText}>Ecuador 🇪🇨</Text>
            <Text style={styles.vsText}>VS</Text>
            <Text style={styles.teamText}>Alemania 🇩🇪</Text>
          </View>
          <Text style={styles.matchDate}>25 de Junio | Nueva York</Text>
        </TouchableOpacity>

        {/* Sección 2: Esquema Táctico */}
        <Text style={styles.sectionHeader}>📋 ONCE TITULAR (DT: BECCACECE)</Text>
        <View style={styles.card}>
          <Text style={styles.playerText}><Text style={styles.boldText}>🧤 Portero:</Text> Hernán Galíndez</Text>
          <Text style={styles.playerText}><Text style={styles.boldText}>🛡️ Defensa (3):</Text> Félix Torres, Willian Pacho, Piero Hincapié</Text>
          <Text style={styles.playerText}><Text style={styles.boldText}>⚙️ Volantes:</Text> Á. Preciado, Alan Franco, Moisés Caicedo, P. Estupiñán</Text>
          <Text style={styles.playerText}><Text style={styles.boldText}>⚡ Ataque:</Text> Gonzalo Plata, Enner Valencia (C), Kendry Páez</Text>
        </View>

      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  splashContainer: {
    position: 'absolute', top: 0, left: 0, right: 0, bottom: 0,
    width: width, height: height, backgroundColor: '#FFD100',
    justifyContent: 'center', alignItems: 'center', zIndex: 9999,
  },
  splashImage: { width: 200, height: 200 },
  scrollContainer: { flexGrow: 1, backgroundColor: '#002B5C' },
  mainContainer: { alignItems: 'center', paddingVertical: 30, paddingHorizontal: 20 },
  logoContainer: { backgroundColor: '#ffffff', padding: 15, borderRadius: 100, marginBottom: 20, elevation: 5 },
  logo: { width: 100, height: 100 },
  title: { fontSize: 24, fontWeight: 'bold', color: '#FFD100', textAlign: 'center', marginBottom: 4 },
  subtitle: { fontSize: 14, color: '#ED1C24', fontWeight: '700', marginBottom: 25, letterSpacing: 0.5 },
  sectionHeader: { alignSelf: 'flex-start', color: '#FFD100', fontSize: 14, fontWeight: 'bold', letterSpacing: 1, marginBottom: 10, marginTop: 15 },
  card: { backgroundColor: '#ffffff', borderRadius: 14, padding: 18, width: '100%', elevation: 3 },
  cardMatch: { backgroundColor: '#ffffff', borderRadius: 14, padding: 15, width: '100%', marginBottom: 12, elevation: 3, borderLeftWidth: 6, borderLeftColor: '#FFD100' },
  matchBadge: { backgroundColor: '#002B5C', paddingHorizontal: 8, paddingVertical: 4, borderRadius: 6, alignSelf: 'flex-start', marginBottom: 8 },
  matchBadgeBlue: { backgroundColor: '#0045A5', paddingHorizontal: 8, paddingVertical: 4, borderRadius: 6, alignSelf: 'flex-start', marginBottom: 8 },
  matchBadgeRed: { backgroundColor: '#ED1C24', paddingHorizontal: 8, paddingVertical: 4, borderRadius: 6, alignSelf: 'flex-start', marginBottom: 8 },
  matchBadgeText: { color: '#ffffff', fontSize: 11, fontWeight: 'bold' },
  matchRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: 4 },
  teamText: { fontSize: 16, fontWeight: 'bold', color: '#334155' },
  vsText: { fontSize: 12, fontWeight: 'bold', color: '#94A3B8' },
  matchDate: { fontSize: 12, color: '#64748B', marginTop: 6, fontStyle: 'italic' },
  playerText: { fontSize: 14, color: '#1E293B', marginBottom: 6 },
  boldText: { fontWeight: 'bold', color: '#002B5C' }
});