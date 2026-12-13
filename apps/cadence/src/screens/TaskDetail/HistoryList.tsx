import { Platform, Text, View } from 'react-native';
import { StyleSheet, useUnistyles } from 'react-native-unistyles';
import SwipeRow, { SwipeAction } from '../../components/SwipeRow';
import { Task } from '../../lib/types';
import { completionStatusColor } from '../../utils/colorUtils';
import {
  cadenceDays,
  formatDriftLabel,
  HistoryEntry,
} from '../../utils/statsUtils';
import { formatHistoryDay } from '../../utils/taskUtils';

interface HistoryListProps {
  task: Task;
  history: HistoryEntry[];
  onEditEntry: (ts: number) => void;
  onDeleteEntry: (ts: number) => void;
}

export default function HistoryList({
  task,
  history,
  onEditEntry,
  onDeleteEntry,
}: HistoryListProps) {
  const { theme } = useUnistyles();
  const cadDays = cadenceDays(task.cadence);
  const cardColor = Platform.select({
    android: theme.colors.surface,
    default: theme.colors.surfaceElevated,
  });

  if (history.length === 0) {
    return (
      <View style={styles.empty}>
        <Text style={styles.emptyText}>No completions yet.</Text>
      </View>
    );
  }

  const entryActions = (ts: number): SwipeAction[] => [
    {
      label: 'Edit',
      symbol: 'pencil',
      color: theme.colors.blue,
      onPress: () => onEditEntry(ts),
    },
    {
      label: 'Delete',
      symbol: 'trash.fill',
      color: theme.colors.error,
      onPress: () => onDeleteEntry(ts),
    },
  ];

  return (
    <View>
      <Text style={styles.headTitle}>History</Text>
      <View style={[styles.card, { backgroundColor: cardColor }]}>
        {history.map((entry, i) => (
          <View key={entry.completedAt}>
            {i > 0 && <View style={styles.separator} />}
            <SwipeRow
              rightActions={entryActions(entry.completedAt)}
              backgroundColor={cardColor}
            >
              <View style={styles.row}>
                <Text style={styles.date}>
                  {formatHistoryDay(entry.completedAt)}
                </Text>
                <Text
                  style={[
                    styles.status,
                    {
                      color:
                        entry.status === 'first'
                          ? theme.colors.label3
                          : completionStatusColor(entry.status, theme.colors),
                    },
                  ]}
                >
                  {entry.deltaDays === null
                    ? 'first'
                    : formatDriftLabel(entry.deltaDays, cadDays).label}
                </Text>
              </View>
            </SwipeRow>
          </View>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create(theme => ({
  headTitle: {
    fontSize: 13,
    fontWeight: '600',
    color: theme.colors.label2,
    textTransform: 'uppercase',
    letterSpacing: 0.1,
    paddingHorizontal: 20,
    paddingTop: 22,
    paddingBottom: 8,
  },
  card: {
    marginHorizontal: 16,
    borderRadius: 22,
    overflow: 'hidden',
  },
  separator: {
    height: 0.5,
    marginLeft: 16,
    backgroundColor: theme.colors.sep,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 10,
    paddingHorizontal: 16,
    paddingVertical: 14,
  },
  date: {
    fontSize: 16,
    color: theme.colors.text,
  },
  status: {
    fontSize: 15,
    fontWeight: '600',
  },
  empty: {
    padding: 40,
    alignItems: 'center',
  },
  emptyText: {
    color: theme.colors.label3,
  },
}));
