import { StatusBar } from "expo-status-bar";
import {
  Text,
  View,
  Pressable,
  ScrollView,
} from "react-native";

import { styles } from "../styles";
import { colors } from "../colors";

const STATUS_BAR = {
  light: "dark",
  dark: "light",
  purpleTheme: "light",
};

export default function ResumoScreen({ navigation, route }) {
  const {
    nome = "Estudante",
    contador = 0,
    meta = 10,
    temaAtual = "light",
  } = route.params ?? {};

  const tema = colors[temaAtual] ?? colors.light;
  const progresso = Math.min((contador / meta) * 100, 100);

  return (
    <View
      style={[
        styles.container,
        { backgroundColor: tema.background },
      ]}
    >
      <StatusBar style={STATUS_BAR[temaAtual] ?? "dark"} />

      <ScrollView contentContainerStyle={styles.conteudo}>
        <View
          style={[
            styles.cartao,
            { backgroundColor: tema.surface },
          ]}
        >
          <Text style={[styles.titulo, { color: tema.text }]}>
            Resumo da Meta
          </Text>

          <Text style={[styles.subtitulo, { color: tema.subtitle }]}>
            Olá, {nome}!
          </Text>

          <View style={styles.linhaMeta}>
            <Text style={{ color: tema.text }}>
              Progresso da meta
            </Text>

            <Text style={{ color: tema.text }}>
              {contador} / {meta}
            </Text>
          </View>

          <View
            style={[
              styles.barraFundo,
              { backgroundColor: tema.progressTrack },
            ]}
          >
            <View
              style={[
                styles.barraProgresso,
                { width: `${progresso}%` },
              ]}
            />
          </View>

          <Text
            style={[
              styles.textoProgresso,
              { color: tema.subtitle },
            ]}
          >
            {Math.round(progresso)}% concluído
          </Text>

          <Text style={[styles.mensagem, { color: colors.warning }]}>
            {contador >= meta
              ? `Parabéns, ${nome}! Você chegou a ${meta} ou mais!`
              : `Faltam ${meta - contador} para concluir a meta.`}
          </Text>

          <View style={styles.linhaBotoes}>
            <Pressable
              style={[styles.botao, { backgroundColor: colors.primary }]}
              onPress={() => navigation.goBack()}
            >
              <Text style={styles.textoBotao}>Voltar</Text>
            </Pressable>
          </View>
        </View>

        {/* RODAPÉ */}
        <Text
          style={[
            styles.rodape,
            { color: tema.subtitle },
          ]}
        >
          Desenvolvido por Davi Asaf na aula de Mobile I
        </Text>
      </ScrollView>
    </View>
  );
}
