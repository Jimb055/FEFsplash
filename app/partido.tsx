import { useLocalSearchParams, useRouter } from 'expo-router';
import React from 'react';
import { SafeAreaView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function DetallePartidoScreen() {
  const router = useRouter();
  const params = useLocalSearchParams(); // Recibe la data del partido seleccionado

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.title}>🇪🇨 Ecuador vs {params.rival}</Text>
        <Text style={styles.subtitle}>Copa Mundial de la FIFA 2026</Text>
        
        <View style={styles.card}>
          <Text style={styles.info}><Text style={styles.bold}>🏆 Instancia:</Text> Fase de Grupos</Text>
          <Text style={styles.info}><Text style={styles.bold}>📅 Fecha:</Text> {params.fecha} de 2026</Text>
          <Text style={styles.info}><Text style={styles.bold}>🕒 Hora:</Text> {params.hora}</Text>
          <Text style={styles.info}><Text style={styles.bold}>🏟️ Estadio:</Text> {params.estadio}</Text>
          <Text style={styles.info}><Text style={styles.bold}>📍 Ciudad:</Text> {params.ciudad}, Estados Unidos</Text>
        </View>

        <TouchableOpacity style={styles.button} onPress={() => router.back()}>
          <Text style={styles.buttonText}>Regresar al Fixture</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#002B5C' },
  content: { flex: 1, padding: 20, justifyContent: 'center', alignItems: 'center' },
  title: { fontSize: 22, fontWeight: 'bold', color: '#FFD100', marginBottom: 6, textAlign: 'center' },
  subtitle: { fontSize: 15, color: '#ffffff', marginBottom: 25, fontStyle: 'italic' },
  card: { backgroundColor: '#ffffff', padding: 20, borderRadius: 14, width: '100%', marginBottom: 30, elevation: 4 },
  info: { fontSize: 15, color: '#334155', marginBottom: 12 },
  bold: { fontWeight: 'bold', color: '#002B5C' },
  button: { backgroundColor: '#ED1C24', paddingVertical: 12, paddingHorizontal: 35, borderRadius: 8, elevation: 2 },
  buttonText: { color: '#ffffff', fontSize: 15, fontWeight: 'bold' }
});