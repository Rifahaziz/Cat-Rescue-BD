import { Pressable, StyleSheet, Text, View } from "react-native";

export const colors = {
  bg: "#F4F1EB",
  card: "#FFFCF8",
  ink: "#1B1916",
  muted: "#6E675E",
  line: "#E4DDD3",
  teal: "#0E6B63",
  tealSoft: "#E5F3F1",
  urgent: "#9C3B24",
  urgentSoft: "#F8EBE6",
};

export function Screen({ children }) {
  return <View style={styles.screen}>{children}</View>;
}

export function SectionTitle({ children }) {
  return <Text style={styles.section}>{children}</Text>;
}

export function Card({ children, onPress }) {
  const body = <View style={styles.card}>{children}</View>;
  if (!onPress) return body;
  return (
    <Pressable onPress={onPress} style={({ pressed }) => pressed && styles.pressed}>
      {body}
    </Pressable>
  );
}

export function Choice({ label, selected, onPress }) {
  return (
    <Pressable
      onPress={onPress}
      style={[styles.choice, selected && styles.choiceOn]}
    >
      <Text style={[styles.choiceText, selected && styles.choiceTextOn]}>
        {label}
      </Text>
    </Pressable>
  );
}

export function PrimaryButton({ label, onPress }) {
  return (
    <Pressable onPress={onPress} style={styles.primary}>
      <Text style={styles.primaryText}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.bg },
  section: {
    fontSize: 13,
    fontWeight: "600",
    color: colors.muted,
    marginBottom: 8,
    letterSpacing: 0.3,
  },
  card: {
    backgroundColor: colors.card,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: colors.line,
    padding: 14,
    marginBottom: 10,
  },
  pressed: { opacity: 0.75 },
  choice: {
    borderWidth: 1,
    borderColor: colors.line,
    backgroundColor: colors.card,
    borderRadius: 999,
    paddingVertical: 8,
    paddingHorizontal: 12,
    marginRight: 8,
    marginBottom: 8,
  },
  choiceOn: { backgroundColor: colors.teal, borderColor: colors.teal },
  choiceText: { color: colors.ink, fontSize: 14 },
  choiceTextOn: { color: "#F7FFFE", fontWeight: "600" },
  primary: {
    backgroundColor: colors.teal,
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: "center",
    marginTop: 8,
  },
  primaryText: { color: "#F7FFFE", fontSize: 16, fontWeight: "600" },
});
