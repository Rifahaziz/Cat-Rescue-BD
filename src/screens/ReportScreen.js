import { useState } from "react";
import { ScrollView, StyleSheet, Text, TextInput, View } from "react-native";
import { AREAS, CONDITIONS } from "../data";
import { Choice, PrimaryButton, Screen, SectionTitle, colors } from "../ui";

export function ReportScreen({ onSubmit }) {
  const [area, setArea] = useState(AREAS[0]);
  const [condition, setCondition] = useState(CONDITIONS[0].id);
  const [note, setNote] = useState("");

  function submit() {
    const selected = CONDITIONS.find((item) => item.id === condition);
    onSubmit({
      id: String(Date.now()),
      area,
      condition: selected.label,
      note: note.trim(),
    });
    setNote("");
  }

  return (
    <Screen>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.title}>Report a cat</Text>
        <Text style={styles.sub}>One photo later. Area and condition for now.</Text>

        <SectionTitle>Locality</SectionTitle>
        <View style={styles.wrap}>
          {AREAS.map((item) => (
            <Choice
              key={item}
              label={item}
              selected={area === item}
              onPress={() => setArea(item)}
            />
          ))}
        </View>

        <SectionTitle>Condition</SectionTitle>
        <View style={styles.wrap}>
          {CONDITIONS.map((item) => (
            <Choice
              key={item.id}
              label={item.label}
              selected={condition === item.id}
              onPress={() => setCondition(item.id)}
            />
          ))}
        </View>

        <SectionTitle>Note</SectionTitle>
        <TextInput
          value={note}
          onChangeText={setNote}
          placeholder="Black and white, under a grey car"
          placeholderTextColor={colors.muted}
          multiline
          style={styles.input}
        />

        <PrimaryButton label="Save report" onPress={submit} />
      </ScrollView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: { padding: 20, paddingBottom: 32 },
  title: { fontSize: 28, fontWeight: "700", color: colors.ink },
  sub: { color: colors.muted, marginTop: 4, marginBottom: 20, fontSize: 15 },
  wrap: { flexDirection: "row", flexWrap: "wrap", marginBottom: 8 },
  input: {
    minHeight: 96,
    borderWidth: 1,
    borderColor: colors.line,
    backgroundColor: colors.card,
    borderRadius: 12,
    padding: 12,
    fontSize: 16,
    color: colors.ink,
    textAlignVertical: "top",
  },
  });
