import { Platform, Text, View } from 'react-native';
import { StyleSheet, useUnistyles } from 'react-native-unistyles';
import { CurrentCycle } from '../../utils/statsUtils';
import {
  formatDaysAgo,
  formatDaysUntil,
  formatHistoryDay,
} from '../../utils/taskUtils';

interface DueSummaryProps {
  lastDone: number | undefined;
  cycle: CurrentCycle;
  accent: string;
}

export default function DueSummary({
  lastDone,
  cycle,
  accent,
}: DueSummaryProps) {
  const { theme } = useUnistyles();
  const overdue = cycle.dueIn < 0;
  const progress = Math.min(1, Math.max(0, cycle.elapsed / cycle.days));
  const cardColor = Platform.select({
    android: theme.colors.surface,
    default: theme.colors.surfaceElevated,
  });

  return (
    <View style={[styles.card, { backgroundColor: cardColor }]}>
      <View style={styles.columns}>
        <View style={styles.column}>
          <Text style={styles.label}>Last done</Text>
          <Text style={styles.big}>
            {lastDone === undefined ? 'Never' : formatDaysAgo(lastDone)}
          </Text>
          {lastDone !== undefined && (
            <Text style={styles.date}>{formatHistoryDay(lastDone)}</Text>
          )}
        </View>
        <View style={[styles.column, styles.right]}>
          <Text style={styles.label}>Next due</Text>
          <Text style={[styles.big, overdue && { color: theme.colors.error }]}>
            {formatDaysUntil(cycle.dueIn)}
          </Text>
          <Text style={styles.date}>{formatHistoryDay(cycle.nextDue)}</Text>
        </View>
      </View>
      <View style={styles.track}>
        <View
          style={[
            styles.fill,
            {
              width: `${progress * 100}%`,
              backgroundColor: overdue ? theme.colors.error : accent,
            },
          ]}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create(theme => ({
  card: {
    marginHorizontal: 16,
    borderRadius: 22,
    padding: 18,
  },
  columns: {
    flexDirection: 'row',
    gap: 12,
  },
  column: {
    flex: 1,
  },
  right: {
    alignItems: 'flex-end',
  },
  label: {
    fontSize: 13,
    fontWeight: '600',
    color: theme.colors.label2,
    textTransform: 'uppercase',
    letterSpacing: 0.1,
  },
  big: {
    fontSize: 24,
    fontWeight: '700',
    letterSpacing: -0.5,
    color: theme.colors.text,
    marginTop: 6,
  },
  date: {
    fontSize: 15,
    color: theme.colors.label3,
    marginTop: 2,
  },
  track: {
    height: 6,
    borderRadius: 3,
    marginTop: 16,
    backgroundColor: theme.colors.fill2,
    overflow: 'hidden',
  },
  fill: {
    height: '100%',
    borderRadius: 3,
  },
}));
