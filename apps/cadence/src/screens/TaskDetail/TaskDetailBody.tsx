import { ScrollView, Text, View } from 'react-native';
import { StyleSheet, useUnistyles } from 'react-native-unistyles';
import CompletionSheet from '../../components/CompletionSheet';
import DatePickerSheet from '../../components/DatePickerSheet';
import NativeButton from '../../components/ui/NativeButton';
import { routes } from '../../lib/routes';
import { getTint } from '../../utils/taskTints';
import { getTodayTimestamp, relativeLabel } from '../../utils/taskUtils';
import DetailHeader from './DetailHeader';
import DueSummary from './DueSummary';
import HistoryList from './HistoryList';
import StatTrio from './StatTrio';
import { useTaskDetail } from './useTaskDetail';

interface TaskDetailBodyProps {
  taskId: string | undefined;
  showEditButton?: boolean;
}

export default function TaskDetailBody({
  taskId,
  showEditButton = false,
}: TaskDetailBodyProps) {
  const { theme, rt } = useUnistyles();
  const dark = rt.themeName === 'dark';
  const {
    router,
    task,
    stats,
    history,
    cycle,
    datePickerOpen,
    editingEntry,
    openEditDatePicker,
    closeDatePicker,
    savePicker,
    markDoneNow,
    deleteCompletion,
    completionSheetOpen,
    openCompletionSheet,
    closeCompletionSheet,
    confirmCompletion,
    unarchiveOpen,
    openUnarchivePicker,
    closeUnarchivePicker,
    confirmUnarchive,
    unarchiveQuickOptions,
  } = useTaskDetail(taskId);

  if (!task || !stats) return <View style={styles.root} />;

  const tint = getTint(task.color);
  const accent = dark ? tint.accentDark : tint.accent;

  const editButton = showEditButton && (
    <NativeButton
      title="Edit"
      systemImage="pencil"
      iconOnly
      style={styles.square}
      onPress={() => router.push(routes.editTask(task.id))}
    />
  );

  return (
    <View style={styles.root}>
      <ScrollView
        contentContainerStyle={styles.scroll}
        contentInsetAdjustmentBehavior="automatic"
      >
        <DetailHeader task={task} />

        {cycle ? (
          <View style={styles.summary}>
            <DueSummary
              lastDone={history[0]?.completedAt}
              cycle={cycle}
              accent={accent}
            />
          </View>
        ) : (
          <Text style={styles.archivedNote}>
            Archived ·{' '}
            {task.lastCompletedAt
              ? `last done ${relativeLabel(task.lastCompletedAt).toLowerCase()}`
              : 'never completed'}
          </Text>
        )}

        <View style={styles.actionsRow}>
          {cycle ? (
            <>
              <NativeButton
                title="Mark done"
                systemImage="checkmark"
                color={theme.colors.success}
                labelColor={theme.colors.onSuccess}
                prominent
                style={styles.grow}
                onPress={markDoneNow}
              />
              <NativeButton
                title="Mark done on a date"
                systemImage="calendar"
                iconOnly
                style={styles.square}
                onPress={openCompletionSheet}
              />
            </>
          ) : (
            <NativeButton
              title="Unarchive"
              systemImage="tray.and.arrow.up.fill"
              color={theme.colors.blue}
              prominent
              style={styles.grow}
              onPress={openUnarchivePicker}
            />
          )}
          {editButton}
        </View>

        <HistoryList
          task={task}
          history={history}
          onEditEntry={openEditDatePicker}
          onDeleteEntry={deleteCompletion}
        />

        <View style={styles.trio}>
          <StatTrio stats={stats} />
        </View>
      </ScrollView>

      <DatePickerSheet
        visible={datePickerOpen}
        initialDate={editingEntry ?? getTodayTimestamp()}
        mode="edit"
        onClose={closeDatePicker}
        onSave={savePicker}
      />

      <CompletionSheet
        visible={completionSheetOpen}
        task={task}
        onClose={closeCompletionSheet}
        onConfirm={confirmCompletion}
      />

      <DatePickerSheet
        visible={unarchiveOpen}
        initialDate={getTodayTimestamp()}
        title="Set next due date"
        selectedLabel="Next due"
        quickOptions={unarchiveQuickOptions}
        allowFuture
        onClose={closeUnarchivePicker}
        onSave={confirmUnarchive}
      />
    </View>
  );
}

const styles = StyleSheet.create(theme => ({
  root: {
    flex: 1,
  },
  scroll: {
    paddingBottom: 40,
  },
  summary: {
    paddingTop: 20,
  },
  archivedNote: {
    fontSize: 15,
    color: theme.colors.label2,
    paddingHorizontal: 20,
    paddingTop: 18,
    paddingBottom: 12,
  },
  trio: {
    marginTop: 24,
    marginHorizontal: 24,
  },
  actionsRow: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 22,
    marginHorizontal: 16,
  },
  grow: {
    flex: 1,
  },
  square: {
    width: 64,
  },
}));
