import { useState } from "react";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { Choice, PrimaryButton, Screen, colors } from "../ui";

const EVENTS = ["Rabies vaccine", "Sterilization"];

export function CatScreen({ cat, onBack }) {
  const [event, setEvent] = useState(EVENTS[0]);
  const [logged, setLogged] = useState([]);

  return (
    <Screen>
      <ScrollView contentContainerStyle={styles.content}>
        <Pressable onPress={onBack}>
          <Text style={styles.back}>Back to queue</Text>
        </Pressable>
        <Text style={styles.title}>{cat.name}</Text>
        <Text style={styles.sub}>{cat.area}</Text>

        <View style={styles.block}>
          <Row label="Color" value={cat.color} />
          <Row label="Age" value={cat.age} />
          <Row label="Sex" value={cat.sex} />
          <Row label="Owner" value={cat.owner} />
          <Row label="Status" value={cat.status} />
          <Row label="Sterilized" value={cat.sterilized} />
          <Row label="Vaccination" value={cat.vaccine} />
        </View>

        <Text style={styles.nextLabel}>Next action</Text>
        <Text style={styles.next}>{cat.next}</Text>
        <Text style={styles.summary}>{cat.summary}</Text>

        <Text style={styles.nextLabel}>Clinic event</Text>
        <View style={styles.wrap}>
          {EVENTS.map((item) => (
            <Choice
              key={item}
              label={item}
              selected={event === item}
              onPress={() => setEvent(item)}
            />
          ))}
        </View>
        <PrimaryButton
          label="Add to this cat"
          onPress={() => setLogged((prev) => [event, ...prev])}
        />
        {logged.map((item, index) => (
          <Text key={`${item}-${index}`} style={styles.logged}>
            Recorded · {item}
          </Text>
        ))}
      </ScrollView>
    </Screen>
  );
}

function Row({ label, value }) {
  return (
    <View style={styles.row}>
      <Text style={styles.label}>{label}</Text>
      <Text style={styles.value}>{value}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  content: { padding: 20, paddingBottom: 40 },
  back: { color: colors.teal, fontSize: 15, fontWeight: "600", marginBottom: 12 },
  title: { fontSize: 28, fontWeight: "700", color: colors.ink },
  sub: { color: colors.muted, marginTop: 4, marginBottom: 16, fontSize: 15 },
  block: {
    backgroundColor: colors.card,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: colors.line,
    paddingHorizontal: 14,
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    gap: 12,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: colors.line,
  },
  label: { color: colors.muted, fontSize: 14 },
  value: { color: colors.ink, fontSize: 14, fontWeight: "600", flex: 1, textAlign: "right" },
  nextLabel: {
    marginTop: 20,
    marginBottom: 6,
    color: colors.muted,
    fontSize: 13,
    fontWeight: "600",
  },
  next: { color: colors.ink, fontSize: 18, fontWeight: "700" },
  summary: { color: colors.ink, marginTop: 6, lineHeight: 20 },
  wrap: { flexDirection: "row", flexWrap: "wrap" },
  logged: { color: colors.teal, marginTop: 10, fontSize: 14 },
});
