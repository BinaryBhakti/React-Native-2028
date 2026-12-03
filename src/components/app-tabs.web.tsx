import { Tabs, TabList, TabSlot, TabTrigger } from 'expo-router/ui';
import { StyleSheet, Text } from 'react-native';

export default function AppTabs() {
  return (
    <Tabs style={styles.tabs}>
      <TabSlot style={styles.slot} />
      <TabList style={styles.bar}>
        <TabTrigger name="home" href="/" style={styles.tab}>
          <Text style={styles.label}>Home</Text>
        </TabTrigger>
        <TabTrigger name="explore" href="/explore" style={styles.tab}>
          <Text style={styles.label}>Explore</Text>
        </TabTrigger>
      </TabList>
    </Tabs>
  );
}

const styles = StyleSheet.create({
  tabs: { flex: 1 },
  slot: { flex: 1 },
  bar: { justifyContent: 'center', gap: 8, backgroundColor: '#f6f4eb' },
  tab: { paddingHorizontal: 20, paddingVertical: 14 },
  label: { color: '#183b31', fontWeight: '700' },
});
