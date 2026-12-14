import { serverApi } from '../../lib/config';
import { Member } from '../../lib/types/member';

class MemberService {
  public async getTopUsers(signal?: AbortSignal): Promise<Member[]> {
    const response = await fetch(`${serverApi}/member/top-users`, { signal });
    if (!response.ok) {
      throw new Error(`Top members request failed (${response.status})`);
    }

    return (await response.json()) as Member[];
  }
}

export default MemberService;
