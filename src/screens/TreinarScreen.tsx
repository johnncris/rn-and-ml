import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';

import colors from '../theme/colors';

// Laboratório do Perceptron
// Monte aqui a tela que treina o modelo pela rota POST /treinar.
// Envie:   { "taxa": 0.001, "epocas": 10000, "embaralhar": true }
// Recebe:  { "acuracia": 0.92, "acertos": 121, "total": 131, "pesos": [...] }

export default function TreinarScreen() {
  return (
    <ScrollView style={styles.flex} contentContainerStyle={styles.container}>
      <View style={styles.header}>
        <MaterialIcons name="science" size={32} color={colors.textLight} />
        <Text style={styles.headerTitle}>Laboratório do Perceptron</Text>
        <Text style={styles.headerSubtitle}>
          Escolha os parâmetros e treine o modelo
        </Text>
      </View>

      {/* Seu formulário entra aqui */}

    </ScrollView>
  );
}

const styles = StyleSheet.create({
  flex: {
    flex: 1,
    backgroundColor: colors.background,
  },
  container: {
    flexGrow: 1,
    paddingBottom: 32,
  },
  header: {
    backgroundColor: colors.primary,
    alignItems: 'center',
    paddingTop: 40,
    paddingBottom: 28,
    paddingHorizontal: 24,
  },
  headerTitle: {
    fontSize: 22,
    fontWeight: '700',
    color: colors.textLight,
    marginTop: 8,
    letterSpacing: 0.5,
  },
  headerSubtitle: {
    fontSize: 13,
    color: '#A8C0E8',
    marginTop: 4,
    textAlign: 'center',
  },
});
