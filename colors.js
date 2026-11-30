/*
  ARQUIVO: colors.js

  OBJETIVO:
  Centralizar todas as cores do aplicativo.

  Assim, podemos mudar a identidade visual
  sem precisar procurar as cores em vários arquivos.
*/

export const colors = {

  // CORES PRINCIPAIS DO APLICATIVO
  primary: "#EA580C",
  success: "#16A34A",
  danger: "#DC2626",
  purple: "#7C3AED",
  secondary: "#64748B",
  progress: "#22A447",
  warning: "#F59E0B", 

  // PALETA DO TEMA CLARO
  light: {

    background: "#F1F5F9",
    surface: "#FFFFFF",
    text: "#0F172A",
    subtitle: "#64748B",
    inputBackground: "#FFFFFF",
    border: "#CBD5E1",
    visor: "#EEF2FF",
    number: "#312E81",
    progressTrack: "#E2E8F0",
    title: "#2563EB",
    success: "#16A34A",

  },

  // PALETA DO TEMA ESCURO
  dark: {

    background: "#0F172A",
    surface: "#1E293B",
    text: "#F8FAFC",
    subtitle: "#CBD5E1",
    inputBackground: "#0F172A",
    border: "#475569",
    visor: "#334155",
    number: "#FFFFFF",
    progressTrack: "#475569",
    title: "#93C5FD",
    success: "#4ADE80",

  },

  // PALETA DO TEMA ROSA
  // Cores principais: fundo, cartão, texto e visor.
  pinkTheme: {

    background: "#500724",
    surface: "#831843",
    text: "#FFF1F2",
    visor: "#9D174D",

    // Complementos necessários para o restante da interface
    subtitle: "#FDA4AF",
    inputBackground: "#701A3A",
    border: "#F472B6",
    number: "#FFFFFF",
    progressTrack: "#9D174D",
    title: "#FBCFE8",
    success: "#86EFAC",

  },

};