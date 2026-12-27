import { ScrollView, StyleSheet, Text, View } from "react-native";
import { Card, Screen, SectionTitle, colors } from "../ui";

export function QueueScreen({ cats, reports, onOpenCat }) {
  const open = cats.filter((cat) => cat.urgency !== "Ready");

  return (
    <Screen>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.title}>Dhaka queue</Text>
        <Text style={styles.sub}>
          Injury first. Exact spots stay off this list.
        </Text>

        <SectionTitle>Open cases</SectionTitle>
        {open.map((cat) => (
          <Card key={cat.id} onPress={() => onOpenCat(cat.id)}>
            <View style={styles.row}>
              <Text style={styles.name}>{cat.area}</Text>
              <Text
                style={[
                  styles.tag,
                  cat.urgency === "Urgent" ? styles.tagUrgent : styles.tagPlanned,
                ]}
              >
                {cat.urgency}
              </Text>
            </View>
            <Text style={styles.body}>{cat.summary}</Text>
            <Text style={styles.meta}>{cat.next}</Text>
          </Card>
        ))}

        {reports.length > 0 && (
          <>
            <SectionTitle>Just reported</SectionTitle>
            {reports.map((report) => (
              <Card key={report.id}>
                <Text style={styles.name}>{report.area}</Text>
                <Text style={styles.body}>{report.condition}</Text>
                {report.note ? <Text style={styles.meta}>{report.note}</Text> : null}
              </Card>
            ))}
          </>
        )}
      </ScrollView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: { padding: 20, paddingBottom: 32 },
  title: { fontSize: 28, fontWeight: "700", color: colors.ink },
  sub: { color: colors.muted, marginTop: 4, marginBottom: 20, fontSize: 15 },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    gap: 8,
  },
  name: { fontSize: 16, fontWeight: "600", color: colors.ink, flex: 1 },
  body: { color: colors.ink, marginTop: 6, fontSize: 14, lineHeight: 20 },
  meta: { color: colors.muted, marginTop: 6, fontSize: 13 },
  tag: { fontSize: 12, fontWeight: "700", overflow: "hidden" },
  tagUrgent: { color: colors.urgent },
  tagPlanned: { color: colors.teal },
});
