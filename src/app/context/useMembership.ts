import { useEffect, useRef, useState } from 'react';
import { Membership } from '../../lib/types/membership';
import MembershipService from '../services/MembershipService';

const membershipService = new MembershipService();

interface MembershipState {
  memberId?: string;
  membership: Membership | null;
  loading: boolean;
  error: string;
}

export function useMembership(memberId?: string) {
  const [state, setState] = useState<MembershipState>({
    membership: null,
    loading: false,
    error: '',
  });
  const [refreshKey, setRefreshKey] = useState(0);
  const [payingFor, setPayingFor] = useState<string | null>(null);
  const currentMemberId = useRef(memberId);
  const paymentInFlight = useRef(false);
  const generation = useRef(0);
  currentMemberId.current = memberId;

  useEffect(() => {
    generation.current += 1;
    const controller = new AbortController();
    setPayingFor(null);
    setState({
      memberId,
      membership: null,
      loading: Boolean(memberId),
      error: '',
    });
    if (memberId) {
      membershipService
        .getMembership(controller.signal)
        .then((membership) => {
          if (!controller.signal.aborted) {
            setState({ memberId, membership, loading: false, error: '' });
          }
        })
        .catch((error: Error) => {
          if (!controller.signal.aborted) {
            setState({ memberId, membership: null, loading: false, error: error.message });
          }
        });
    }
    return () => {
      controller.abort();
      generation.current += 1;
    };
  }, [memberId, refreshKey]);

  const activate = async (planId: string): Promise<boolean> => {
    if (!memberId || paymentInFlight.current) return false;
    const owner = memberId;
    const requestGeneration = generation.current;
    paymentInFlight.current = true;
    setPayingFor(owner);
    setState((previous) => ({ ...previous, error: '' }));
    try {
      const membership = await membershipService.activateTestMembership(planId);
      if (
        currentMemberId.current !== owner ||
        generation.current !== requestGeneration
      ) return false;
      setState({ memberId: owner, membership, loading: false, error: '' });
      return true;
    } catch (error) {
      if (
        currentMemberId.current === owner &&
        generation.current === requestGeneration
      ) {
        setState((previous) => ({
          ...previous,
          error: error instanceof Error ? error.message : 'Test payment failed. Please try again.',
        }));
      }
      return false;
    } finally {
      paymentInFlight.current = false;
      if (generation.current === requestGeneration) setPayingFor(null);
    }
  };

  return {
    membership: state.memberId === memberId ? state.membership : null,
    loading: Boolean(memberId) && (state.memberId !== memberId || state.loading),
    error: state.memberId === memberId ? state.error : '',
    paying: payingFor === memberId,
    refresh: () => setRefreshKey((key) => key + 1),
    activate,
  };
}
