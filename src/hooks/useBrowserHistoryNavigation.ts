import { useEffect, useRef } from 'react';
import { UserType } from '../types';

export type AppView = 'setup' | 'quiz' | 'results' | 'config';
export type ConfigTab = 'questions' | 'ai' | 'db' | 'general' | 'library';

export interface AppNavSnapshot {
  view: AppView;
  selectedQuestionIndex: number | null;
  selectedParticipantId: string | null;
  viewingParticipantId: string | null;
  configTab: ConfigTab | null;
  fullScreenEditingQuestionId: string | null;
  showConfigInput: boolean;
  showAnswerImportModal: boolean;
  zoomedImageUrl: string | null;
  showHowItWorks: boolean;
  showRouteGeoTagModal: boolean;
  showUrlHelpModal: boolean;
  showApiKeyInput: boolean;
  showBackupChoiceModal: boolean;
  showSettingsHelp: boolean;
  showResetConfirm: boolean;
  showClearConfirm: boolean;
  showCreateNewQuizConfirm: boolean;
  showCreateQuestionModal: UserType | 'båda' | null;
  showBulkDeleteConfirm: boolean;
  hasLoadConfirm: boolean;
  hasParticipantToDelete: boolean;
  hasDbConfirmation: boolean;
  hasCustomAlert: boolean;
  isLanguageMenuOpen: boolean;
}

interface HistoryEntryPayload {
  __familyQuizNav: AppNavSnapshot;
  __navIndex: number;
}

function isSameNavSnapshot(a?: AppNavSnapshot | null, b?: AppNavSnapshot | null): boolean {
  if (!a || !b) return false;
  return (
    a.view === b.view &&
    a.selectedQuestionIndex === b.selectedQuestionIndex &&
    a.selectedParticipantId === b.selectedParticipantId &&
    a.viewingParticipantId === b.viewingParticipantId &&
    a.configTab === b.configTab &&
    a.fullScreenEditingQuestionId === b.fullScreenEditingQuestionId &&
    a.showConfigInput === b.showConfigInput &&
    a.showAnswerImportModal === b.showAnswerImportModal &&
    a.zoomedImageUrl === b.zoomedImageUrl &&
    a.showHowItWorks === b.showHowItWorks &&
    a.showRouteGeoTagModal === b.showRouteGeoTagModal &&
    a.showUrlHelpModal === b.showUrlHelpModal &&
    a.showApiKeyInput === b.showApiKeyInput &&
    a.showBackupChoiceModal === b.showBackupChoiceModal &&
    a.showSettingsHelp === b.showSettingsHelp &&
    a.showResetConfirm === b.showResetConfirm &&
    a.showClearConfirm === b.showClearConfirm &&
    a.showCreateNewQuizConfirm === b.showCreateNewQuizConfirm &&
    a.showCreateQuestionModal === b.showCreateQuestionModal &&
    a.showBulkDeleteConfirm === b.showBulkDeleteConfirm &&
    a.hasLoadConfirm === b.hasLoadConfirm &&
    a.hasParticipantToDelete === b.hasParticipantToDelete &&
    a.hasDbConfirmation === b.hasDbConfirmation &&
    a.hasCustomAlert === b.hasCustomAlert &&
    a.isLanguageMenuOpen === b.isLanguageMenuOpen
  );
}

function hasAnyOpenOverlay(s: AppNavSnapshot): boolean {
  return Boolean(
    s.fullScreenEditingQuestionId ||
    s.showConfigInput ||
    s.showAnswerImportModal ||
    s.zoomedImageUrl ||
    s.showHowItWorks ||
    s.showRouteGeoTagModal ||
    s.showUrlHelpModal ||
    s.showApiKeyInput ||
    s.showBackupChoiceModal ||
    s.showSettingsHelp ||
    s.showResetConfirm ||
    s.showClearConfirm ||
    s.showCreateNewQuizConfirm ||
    s.showCreateQuestionModal ||
    s.showBulkDeleteConfirm ||
    s.hasLoadConfirm ||
    s.hasParticipantToDelete ||
    s.hasDbConfirmation ||
    s.hasCustomAlert ||
    s.isLanguageMenuOpen
  );
}

function isReturningWithinSameView(from: AppNavSnapshot, to: AppNavSnapshot): boolean {
  if (from.view !== to.view) return false;

  // Closing an overlay/modal
  if (hasAnyOpenOverlay(from) && !hasAnyOpenOverlay(to)) {
    return true;
  }

  // Closing zoomed image or fullscreen editor back to parent
  if (from.zoomedImageUrl !== null && to.zoomedImageUrl === null) return true;
  if (from.fullScreenEditingQuestionId !== null && to.fullScreenEditingQuestionId === null) return true;

  // Closing a question or participant sub-view inside 'quiz'
  if (from.view === 'quiz') {
    if (from.selectedQuestionIndex !== null && to.selectedQuestionIndex === null) return true;
    if (
      from.selectedQuestionIndex === to.selectedQuestionIndex &&
      from.selectedParticipantId !== null &&
      to.selectedParticipantId === null
    ) {
      return true;
    }
  }

  // Closing participant detail inside 'results'
  if (from.view === 'results' && from.viewingParticipantId !== null && to.viewingParticipantId === null) {
    return true;
  }

  return false;
}

export function useBrowserHistoryNavigation(
  currentSnapshot: AppNavSnapshot,
  applySnapshot: (snapshot: AppNavSnapshot) => void
) {
  const navStackRef = useRef<AppNavSnapshot[]>([currentSnapshot]);
  const navIndexRef = useRef<number>(0);
  const pendingSilentBacksRef = useRef<number>(0);
  const isApplyingPopStateRef = useRef<boolean>(false);
  const latestSnapshotRef = useRef<AppNavSnapshot>(currentSnapshot);
  const applySnapshotRef = useRef(applySnapshot);

  latestSnapshotRef.current = currentSnapshot;
  applySnapshotRef.current = applySnapshot;

  useEffect(() => {
    if (typeof window === 'undefined' || !window.history) return;

    const initialSnap = latestSnapshotRef.current;
    navStackRef.current = [initialSnap];
    navIndexRef.current = 0;
    pendingSilentBacksRef.current = 0;

    try {
      const existingState =
        window.history.state && typeof window.history.state === 'object'
          ? { ...window.history.state }
          : {};
      const payload: HistoryEntryPayload = {
        __familyQuizNav: initialSnap,
        __navIndex: 0,
      };
      window.history.replaceState({ ...existingState, ...payload }, '');
    } catch {
      // Ignore restricted history environments
    }

    const handlePopState = (event: PopStateEvent) => {
      const state = event.state as Partial<HistoryEntryPayload> | null;
      const targetIdx = typeof state?.__navIndex === 'number' ? state.__navIndex : -1;

      if (pendingSilentBacksRef.current > 0) {
        pendingSilentBacksRef.current -= 1;
        if (targetIdx === -1 || targetIdx >= navIndexRef.current) {
          return;
        }
      }

      if (state && state.__familyQuizNav) {
        const targetSnap = state.__familyQuizNav;
        const clampedIdx = targetIdx >= 0 ? targetIdx : 0;
        navIndexRef.current = clampedIdx;
        navStackRef.current[clampedIdx] = targetSnap;
        isApplyingPopStateRef.current = true;
        applySnapshotRef.current(targetSnap);
      }
    };

    window.addEventListener('popstate', handlePopState);
    return () => {
      window.removeEventListener('popstate', handlePopState);
    };
  }, []);

  const snapshotKey = JSON.stringify(currentSnapshot);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.history) return;

    if (isApplyingPopStateRef.current) {
      isApplyingPopStateRef.current = false;
      navStackRef.current[navIndexRef.current] = currentSnapshot;
      return;
    }

    const currentIdx = navIndexRef.current;
    const currentTop = navStackRef.current[currentIdx];

    if (isSameNavSnapshot(currentSnapshot, currentTop)) {
      return;
    }

    // Check if user returned to an ancestor state via an in-app Back/Close/Submit action
    if (currentIdx > 0 && currentTop) {
      const prevIdx = currentIdx - 1;
      const isDirectBack = isSameNavSnapshot(currentSnapshot, navStackRef.current[prevIdx]);
      const isAncestorReturn = isReturningWithinSameView(currentTop, currentSnapshot);

      if (isDirectBack && (currentSnapshot.view === currentTop.view || hasAnyOpenOverlay(currentTop))) {
        navIndexRef.current = prevIdx;
        navStackRef.current = navStackRef.current.slice(0, prevIdx + 1);
        pendingSilentBacksRef.current += 1;
        try {
          window.history.back();
        } catch {
          pendingSilentBacksRef.current = Math.max(0, pendingSilentBacksRef.current - 1);
        }
        return;
      }

      if (isAncestorReturn) {
        // Search backwards within the same view for the matching parent snapshot
        for (let k = prevIdx; k >= 0; k--) {
          const candidate = navStackRef.current[k];
          if (!candidate || candidate.view !== currentSnapshot.view) break;
          if (isSameNavSnapshot(currentSnapshot, candidate)) {
            const delta = k - currentIdx;
            navIndexRef.current = k;
            navStackRef.current = navStackRef.current.slice(0, k + 1);
            pendingSilentBacksRef.current += 1;
            try {
              window.history.go(delta);
            } catch {
              pendingSilentBacksRef.current = Math.max(0, pendingSilentBacksRef.current - 1);
            }
            return;
          }
        }
      }

      // If an overlay was open and the user navigated directly to a different view (e.g. loading a quiz from modal),
      // replace the overlay history entry rather than leaving a dismissed modal in the back stack.
      if (hasAnyOpenOverlay(currentTop) && !hasAnyOpenOverlay(currentSnapshot)) {
        navStackRef.current[currentIdx] = currentSnapshot;
        try {
          const existingState =
            window.history.state && typeof window.history.state === 'object'
              ? { ...window.history.state }
              : {};
          window.history.replaceState(
            { ...existingState, __familyQuizNav: currentSnapshot, __navIndex: currentIdx },
            ''
          );
        } catch {
          // ignore
        }
        return;
      }
    }

    // Forward navigation: push a new browser history entry
    const nextIdx = currentIdx + 1;
    navStackRef.current = [...navStackRef.current.slice(0, nextIdx), currentSnapshot];
    navIndexRef.current = nextIdx;

    try {
      const payload: HistoryEntryPayload = {
        __familyQuizNav: currentSnapshot,
        __navIndex: nextIdx,
      };
      window.history.pushState(payload, '');
    } catch {
      // ignore
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [snapshotKey]);
}
