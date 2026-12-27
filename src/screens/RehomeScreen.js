import { ScrollView, StyleSheet, Text } from "react-native";
import { Card, Screen, colors } from "../ui";

export function RehomeScreen({ cats }) {
  const ready = cats.filter((cat) => cat.urgency === "Ready");

  return (
    <Screen>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.title}>Ready for a home</Text>
        <Text style={styles.sub}>
          Only cats a coordinator has marked ready. Street cats stay off this list.
        </Text>
        {ready.map((cat) => (
          <Card key={cat.id}>
            <Text style={styles.name}>{cat.name}</Text>
            <Text style={styles.body}>
              {cat.age} · {cat.color}
            </Text>
            <Text style={styles.meta}>
              {cat.area} · {cat.vaccine}
            </Text>
          </Card>
        ))}
      </ScrollView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: { padding: 20, paddingBottom: 32 },
  title: { fontSize: 28, fontWeight: "700", color: colors.ink },
  sub: { color: colors.muted, marginTop: 4, marginBottom: 20, fontSize: 15, lineHeight: 21 },
  name: { fontSize: 18, fontWeight: "700", color: colors.ink },
  body: { color: colors.ink, marginTop: 6, fontSize: 15 },
  meta: { color: colors.muted, marginTop: 6, fontSize: 13 },
});
