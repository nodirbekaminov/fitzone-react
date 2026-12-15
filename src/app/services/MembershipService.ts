import { serverApi } from '../../lib/config';
import { Membership } from '../../lib/types/membership';

class MembershipService {
  private async request(init: RequestInit): Promise<Membership | null> {
    const path = init.method === 'POST' ? '/member/membership/test' : '/member/membership';
    const response = await fetch(`${serverApi}${path}`, {
      ...init,
      credentials: 'include',
      headers: init.body ? { 'Content-Type': 'application/json' } : undefined,
    });
    const payload = await response.json().catch(() => null);
    if (!response.ok) {
      throw new Error(
        payload?.message || 'Your membership could not be loaded. Please try again.'
      );
    }
    return payload.membership;
  }

  public getMembership(signal?: AbortSignal): Promise<Membership | null> {
    return this.request({ signal });
  }

  public async activateTestMembership(planId: string): Promise<Membership> {
    const membership = await this.request({
      method: 'POST',
      body: JSON.stringify({ planId }),
    });
    if (!membership) {
      throw new Error('Your test payment could not be completed. Please try again.');
    }
    return membership;
  }
}

export default MembershipService;
