import { useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { StatusBar } from "expo-status-bar";
import { CATS } from "./src/data";
import { CatScreen } from "./src/screens/CatScreen";
import { QueueScreen } from "./src/screens/QueueScreen";
import { RehomeScreen } from "./src/screens/RehomeScreen";
import { ReportScreen } from "./src/screens/ReportScreen";
import { colors } from "./src/ui";

const TABS = [
  { id: "queue", label: "Queue" },
  { id: "report", label: "Report" },
  { id: "rehome", label: "Rehome" },
];

export default function App() {
  const [tab, setTab] = useState("queue");
  const [catId, setCatId] = useState(null);
  const [reports, setReports] = useState([]);
  const cat = CATS.find((item) => item.id === catId);

  return (
    <View style={styles.app}>
      <StatusBar style="dark" />
      <View style={styles.body}>
        {cat ? (
          <CatScreen cat={cat} onBack={() => setCatId(null)} />
        ) : tab === "queue" ? (
          <QueueScreen
            cats={CATS}
            reports={reports}
            onOpenCat={setCatId}
          />
        ) : tab === "report" ? (
          <ReportScreen
            onSubmit={(report) => {
              setReports((prev) => [report, ...prev]);
              setTab("queue");
            }}
          />
        ) : (
          <RehomeScreen cats={CATS} />
        )}
      </View>
      {cat ? null : (
        <View style={styles.tabs}>
          {TABS.map((item) => {
            const active = tab === item.id;
            return (
              <Pressable
                key={item.id}
                onPress={() => setTab(item.id)}
                style={styles.tab}
              >
                <Text style={[styles.tabLabel, active && styles.tabOn]}>
                  {item.label}
                </Text>
              </Pressable>
            );
          })}
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  app: { flex: 1, backgroundColor: colors.bg, paddingTop: 48 },
  body: { flex: 1 },
  tabs: {
    flexDirection: "row",
    borderTopWidth: 1,
    borderTopColor: colors.line,
    backgroundColor: "#FFFCF8",
    paddingBottom: 18,
    paddingTop: 8,
  },
  tab: { flex: 1, alignItems: "center", paddingVertical: 8 },
  tabLabel: { color: colors.muted, fontSize: 14, fontWeight: "600" },
  tabOn: { color: colors.teal },
});
