export interface PendingMembership {
  planId: string;
  savedAt: string;
}

const storageKey = (memberId: string) =>
  `fitzone-pending-membership:${encodeURIComponent(memberId)}`;

export function savePendingMembership(
  memberId: string,
  planId: string
): PendingMembership | null {
  const pending: PendingMembership = {
    planId,
    savedAt: new Date().toISOString(),
  };
  try {
    window.localStorage.setItem(storageKey(memberId), JSON.stringify(pending));
    return pending;
  } catch {
    return null;
  }
}

export function getPendingMembership(
  memberId: string
): PendingMembership | null {
  try {
    const value = window.localStorage.getItem(storageKey(memberId));
    if (!value) return null;
    const pending = JSON.parse(value) as Partial<PendingMembership>;
    if (typeof pending.planId !== 'string' || typeof pending.savedAt !== 'string') {
      return null;
    }
    return { planId: pending.planId, savedAt: pending.savedAt };
  } catch {
    return null;
  }
}

export function clearPendingMembership(memberId: string): void {
  try {
    window.localStorage.removeItem(storageKey(memberId));
  } catch {
    // Active membership remains available from the server without browser storage.
  }
}
