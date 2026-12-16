// Structured-log helpers for analytics-grade events.
//
// Privacy contract (apps/marketing/app/privacy.tsx):
//   - We collect anonymous crash reports + aggregate performance metrics.
//   - We do NOT collect task names, contents, schedules (cadence), or the
//     history of when tasks are ticked off. Settings stay on device.
//
// Therefore: bare event firings here act as aggregate counters, but the
// per-event `attributes` map MUST NOT include cadence type/value, color,
// glyph, completion timing, task counts, or settings values. The one
// exception is `feedbackSent`, which sends the message and optional email
// the user writes on the Feedback screen. Helpers in this file are the only
// path that should call Observe.logEvent or Observe.reportFeedback so the
// policy can be reviewed in one place.

import { Observe } from 'expo-observe';

type FeedbackKind = 'feedback' | 'feature' | 'bug';
type WidgetDismissReason = 'dismiss' | 'learn_more';

export function errorReason(err: unknown): string {
  if (err instanceof Error) return err.constructor.name;
  return 'Unknown';
}

export const logs = {
  onboardingCompleted: (replayed: boolean) =>
    Observe.logEvent('onboarding.completed', {
      attributes: { replayed },
    }),

  taskCreated: (fromStarter: boolean) =>
    Observe.logEvent('task.created', {
      attributes: { fromStarter },
    }),

  taskCompleted: () => Observe.logEvent('task.completed'),

  taskUncompleted: () => Observe.logEvent('task.uncompleted'),

  taskDeleted: () => Observe.logEvent('task.deleted'),

  taskArchived: () => Observe.logEvent('task.archived'),

  taskUnarchived: () => Observe.logEvent('task.unarchived'),

  todoCreated: () => Observe.logEvent('todo.created'),

  todoCompleted: () => Observe.logEvent('todo.completed'),

  todoEdited: () => Observe.logEvent('todo.edited'),

  todoDeleted: () => Observe.logEvent('todo.deleted'),

  todosCleared: () => Observe.logEvent('todo.cleared'),

  settingsTodosToggled: () => Observe.logEvent('settings.todos_toggled'),

  widgetNudgeDismissed: (via: WidgetDismissReason) =>
    Observe.logEvent('widget.nudge_dismissed', {
      attributes: { via },
    }),

  widgetTimelineUpdated: () => Observe.logEvent('widget.timeline_updated'),

  widgetTimelineFailed: (err: unknown) =>
    Observe.logEvent('widget.timeline_failed', {
      severity: 'warn',
      attributes: { reason: errorReason(err) },
    }),

  widgetTimelineMissing: () =>
    Observe.logEvent('widget.timeline_missing', { severity: 'warn' }),

  settingsExportCompleted: () => Observe.logEvent('settings.export_completed'),

  settingsImportCompleted: () => Observe.logEvent('settings.import_completed'),

  syncEnabled: () => Observe.logEvent('sync.enabled'),

  syncDisabled: () => Observe.logEvent('sync.disabled'),

  syncCompleted: () => Observe.logEvent('sync.completed'),

  syncFailed: (err: unknown) =>
    Observe.logEvent('sync.failed', {
      severity: 'warn',
      attributes: { reason: errorReason(err) },
    }),

  feedbackSent: (kind: FeedbackKind, message: string, email?: string) =>
    Observe.reportFeedback({
      id: 'feedback-screen',
      message,
      attributes: { kind, ...(email ? { contact_email: email } : null) },
    }),

  settingsRateFailed: (err: unknown) =>
    Observe.logEvent('settings.rate_failed', {
      severity: 'warn',
      attributes: { reason: errorReason(err) },
    }),

  reviewRequested: () => Observe.logEvent('review.requested'),

  reviewRequestFailed: (err: unknown) =>
    Observe.logEvent('review.request_failed', {
      severity: 'warn',
      attributes: { reason: errorReason(err) },
    }),

  settingsExportFailed: (err: unknown) =>
    Observe.logEvent('settings.export_failed', {
      severity: 'warn',
      attributes: { reason: errorReason(err) },
    }),

  settingsImportFailed: (err: unknown) =>
    Observe.logEvent('settings.import_failed', {
      severity: 'warn',
      attributes: { reason: errorReason(err) },
    }),
};
