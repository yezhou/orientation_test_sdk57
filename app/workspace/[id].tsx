import { Link, useLocalSearchParams } from 'expo-router';
import { useMemo, useState } from 'react';
import {
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  View,
  useWindowDimensions,
} from 'react-native';

type Row = {
  id: string;
  name: string;
};

const rows: Row[] = Array.from({ length: 30 }, (_, index) => ({
  id: `file-${index + 1}`,
  name: `Test file ${index + 1}`,
}));

export default function WorkspaceScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const dimensions = useWindowDimensions();
  const [globalTapCount, setGlobalTapCount] = useState(0);
  const [rowTapCounts, setRowTapCounts] = useState<Record<string, number>>({});
  const [lastTap, setLastTap] = useState('None');

  const windowLabel = useMemo(
    () => `${Math.round(dimensions.width)} x ${Math.round(dimensions.height)}`,
    [dimensions.height, dimensions.width],
  );

  const bumpRow = (row: Row) => {
    setGlobalTapCount((value) => value + 1);
    setRowTapCounts((value) => ({
      ...value,
      [row.id]: (value[row.id] ?? 0) + 1,
    }));
    setLastTap(row.name);
  };

  return (
    <View style={styles.screen}>
      <View style={styles.headerBlock}>
        <Text style={styles.title}>Workspace {id}</Text>
        <Text style={styles.meta}>Window: {windowLabel}</Text>
        <Text style={styles.meta}>Total content taps: {globalTapCount}</Text>
        <Text style={styles.meta}>Last tap: {lastTap}</Text>
        <Link href="/video" asChild>
          <Pressable style={styles.videoButton}>
            <Text style={styles.videoText}>Open video player</Text>
          </Pressable>
        </Link>
      </View>

      <FlatList
        data={rows}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        renderItem={({ item }) => (
          <Pressable style={styles.row} onPress={() => bumpRow(item)}>
            <View>
              <Text style={styles.rowTitle}>{item.name}</Text>
              <Text style={styles.rowSubtitle}>Tap count: {rowTapCounts[item.id] ?? 0}</Text>
            </View>
            <Text style={styles.rowChevron}>Tap</Text>
          </Pressable>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#f8fafc',
  },
  headerBlock: {
    padding: 16,
    gap: 8,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: '#d1d5db',
    backgroundColor: '#ffffff',
  },
  title: {
    fontSize: 22,
    fontWeight: '700',
    color: '#111827',
  },
  meta: {
    fontSize: 14,
    color: '#4b5563',
  },
  videoButton: {
    height: 48,
    marginTop: 8,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#111827',
  },
  videoText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#ffffff',
  },
  listContent: {
    padding: 12,
    gap: 10,
  },
  row: {
    minHeight: 64,
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 8,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: '#d1d5db',
    backgroundColor: '#ffffff',
  },
  rowTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#111827',
  },
  rowSubtitle: {
    marginTop: 4,
    fontSize: 13,
    color: '#6b7280',
  },
  rowChevron: {
    fontSize: 13,
    fontWeight: '700',
    color: '#2563eb',
  },
});
