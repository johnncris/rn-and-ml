import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Platform,
} from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';

import colors from '../theme/colors';

function InfoCard({
  icon,
  title,
  children,
}: {
  icon: React.ComponentProps<typeof MaterialIcons>['name'];
  title: string;
  children: React.ReactNode;
}) {
  return (
    <View style={styles.card}>
      <View style={styles.cardHeader}>
        <MaterialIcons name={icon} size={22} color={colors.primary} />
        <Text style={styles.cardTitle}>{title}</Text>
      </View>
      <View style={styles.divider} />
      {children}
    </View>
  );
}

export default function AboutScreen() {
  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
    >
      <View style={styles.header}>
        <MaterialIcons name="info" size={32} color={colors.textLight} />
        <Text style={styles.headerTitle}>Sobre o Aplicativo</Text>
        <Text style={styles.headerSubtitle}>
          Classificação de peixes com Perceptron
        </Text>
      </View>

      <InfoCard icon="table-chart" title="O Dataset">
        <Text style={styles.text}>
          Este aplicativo utiliza o <Text style={styles.bold}>dataset Salmon vs Sea Bass</Text>,
          um conjunto de dados clássico na área de reconhecimento de padrões,
          composto por <Text style={styles.bold}>130 amostras</Text> de dois tipos
          de peixe — salmão e robalo — descritas por duas características:
        </Text>

        <View style={styles.featureRow}>
          <MaterialIcons name="wb-sunny" size={16} color={colors.primaryLight} />
          <Text style={styles.featureText}>
            <Text style={styles.bold}>Lightness (luminosidade):</Text>{' '}
            intensidade média de luz refletida pela escama do peixe.
          </Text>
        </View>

        <View style={styles.featureRow}>
          <MaterialIcons name="straighten" size={16} color={colors.primaryLight} />
          <Text style={styles.featureText}>
            <Text style={styles.bold}>Width (largura):</Text>{' '}
            largura média do peixe medida em determinadas regiões do corpo.
          </Text>
        </View>

        <Text style={styles.text}>
          O rótulo de cada amostra indica a espécie:{' '}
          <Text style={[styles.bold, { color: colors.salmon }]}>0 = Salmão</Text>
          {' '}e{' '}
          <Text style={[styles.bold, { color: colors.seabass }]}>1 = Robalo</Text>.
        </Text>
      </InfoCard>

      <InfoCard icon="psychology" title="O Algoritmo — Perceptron">
        <Text style={styles.text}>
          O <Text style={styles.bold}>Perceptron</Text> é o modelo de rede neural
          mais simples, proposto por Frank Rosenblatt em 1958. Ele imita o funcionamento
          básico de um neurônio biológico: recebe entradas, pondera cada uma com um
          peso, soma tudo e toma uma decisão binária.
        </Text>

        <Text style={styles.text}>
          O modelo aprende ajustando seus <Text style={styles.bold}>pesos</Text> a cada
          erro cometido durante o treinamento, seguindo a regra:
        </Text>

        <View style={styles.formulaBox}>
          <Text style={styles.formula}>
            w_novo = w_atual + α × erro × x
          </Text>
          <Text style={styles.formulaLegend}>
            α = taxa de aprendizagem · erro = real − predito · x = entrada
          </Text>
        </View>

        <Text style={styles.text}>
          Neste app, o Perceptron utiliza <Text style={styles.bold}>3 pesos</Text>:
          um para o <Text style={styles.italic}>bias</Text> (intercepto), um para
          o <Text style={styles.italic}>lightness</Text> e um para o{' '}
          <Text style={styles.italic}>width</Text>.
          A classificação final é determinada pelo sinal da soma ponderada:
          positivo → Robalo, negativo/zero → Salmão.
        </Text>
      </InfoCard>

      <InfoCard icon="device-hub" title="Como Funciona">
        <Text style={styles.text}>
          A arquitetura do app é dividida em duas partes:
        </Text>

        <View style={styles.stepRow}>
          <View style={styles.stepBadge}>
            <Text style={styles.stepNumber}>1</Text>
          </View>
          <Text style={styles.stepText}>
            <Text style={styles.bold}>Backend (Python/Flask):</Text> treina o
            Perceptron com o dataset ao iniciar e expõe um endpoint{' '}
            <Text style={styles.code}>/predict</Text> que recebe os dados e
            retorna a espécie classificada.
          </Text>
        </View>

        <View style={styles.stepRow}>
          <View style={styles.stepBadge}>
            <Text style={styles.stepNumber}>2</Text>
          </View>
          <Text style={styles.stepText}>
            <Text style={styles.bold}>Frontend (React Native/Expo):</Text> coleta
            os valores digitados pelo usuário, envia ao backend via HTTP POST e
            exibe o resultado na tela.
          </Text>
        </View>
      </InfoCard>

      <Text style={styles.footer}>
        Desenvolvido para fins educacionais · PPGCC / IFCE
      </Text>

    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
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
  card: {
    backgroundColor: colors.surface,
    margin: 16,
    marginBottom: 0,
    borderRadius: 12,
    padding: 20,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginBottom: 10,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: colors.textPrimary,
    letterSpacing: 0.3,
  },
  divider: {
    height: 1,
    backgroundColor: colors.border,
    marginBottom: 14,
  },
  text: {
    fontSize: 14,
    color: colors.textPrimary,
    lineHeight: 22,
    marginBottom: 10,
  },
  bold: {
    fontWeight: '700',
  },
  italic: {
    fontStyle: 'italic',
  },
  code: {
    fontFamily: Platform.OS === 'ios' ? 'Courier New' : 'monospace',
    backgroundColor: '#E8EEF8',
    color: colors.primary,
    paddingHorizontal: 4,
    borderRadius: 3,
    fontSize: 13,
  },
  featureRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 8,
    marginBottom: 8,
    paddingLeft: 4,
  },
  featureText: {
    flex: 1,
    fontSize: 14,
    color: colors.textPrimary,
    lineHeight: 20,
  },
  formulaBox: {
    backgroundColor: '#EEF2FA',
    borderRadius: 8,
    padding: 14,
    marginVertical: 10,
    alignItems: 'center',
    borderLeftWidth: 4,
    borderLeftColor: colors.primary,
  },
  formula: {
    fontFamily: Platform.OS === 'ios' ? 'Courier New' : 'monospace',
    fontSize: 15,
    color: colors.primary,
    fontWeight: '700',
  },
  formulaLegend: {
    fontSize: 11,
    color: colors.textSecondary,
    marginTop: 4,
    textAlign: 'center',
  },
  stepRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
    marginBottom: 12,
  },
  stepBadge: {
    width: 26,
    height: 26,
    borderRadius: 13,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 1,
  },
  stepNumber: {
    color: colors.textLight,
    fontSize: 13,
    fontWeight: '700',
  },
  stepText: {
    flex: 1,
    fontSize: 14,
    color: colors.textPrimary,
    lineHeight: 22,
  },
  footer: {
    textAlign: 'center',
    fontSize: 12,
    color: colors.textSecondary,
    marginTop: 24,
    marginBottom: 8,
  },
});
