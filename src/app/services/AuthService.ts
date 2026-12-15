import { serverApi } from '../../lib/config';
import { Member } from '../../lib/types/member';

export interface LoginInput {
  memberNick: string;
  memberPassword: string;
}

export interface SignupInput extends LoginInput {
  memberPhone: string;
  memberAddress?: string;
}

export interface MemberUpdateInput {
  memberNick?: string;
  memberPhone?: string;
  memberAddress?: string;
  memberDesc?: string;
  memberPassword?: string;
  memberImage?: File;
}

class AuthService {
  private async request<T>(path: string, init: RequestInit = {}): Promise<T> {
    const response = await fetch(`${serverApi}${path}`, {
      ...init,
      credentials: 'include',
      headers: {
        ...(init.body &&
        !(typeof FormData !== 'undefined' && init.body instanceof FormData)
          ? { 'Content-Type': 'application/json' }
          : {}),
        ...init.headers,
      },
    });

    const payload = await response.json().catch(() => null);
    if (!response.ok) {
      const message =
        payload?.message ||
        payload?.name ||
        `Request failed (${response.status})`;
      throw new Error(String(message));
    }
    return payload as T;
  }

  public async login(input: LoginInput): Promise<Member> {
    const result = await this.request<{ member: Member }>('/member/login', {
      method: 'POST',
      body: JSON.stringify(input),
    });
    return result.member;
  }

  public async signup(input: SignupInput): Promise<Member> {
    const result = await this.request<{ member: Member }>('/member/signup', {
      method: 'POST',
      body: JSON.stringify(input),
    });
    return result.member;
  }

  public getMemberDetail(): Promise<Member> {
    return this.request<Member>('/member/detail');
  }

  public updateMember(input: MemberUpdateInput): Promise<Member> {
    if (input.memberImage) {
      const formData = new FormData();
      formData.append('memberImage', input.memberImage);
      if (input.memberNick !== undefined)
        formData.append('memberNick', input.memberNick);
      if (input.memberPhone !== undefined)
        formData.append('memberPhone', input.memberPhone);
      if (input.memberAddress !== undefined)
        formData.append('memberAddress', input.memberAddress);
      if (input.memberDesc !== undefined)
        formData.append('memberDesc', input.memberDesc);
      if (input.memberPassword !== undefined)
        formData.append('memberPassword', input.memberPassword);

      return this.request<Member>('/member/update', {
        method: 'POST',
        body: formData,
      });
    }

    return this.request<Member>('/member/update', {
      method: 'POST',
      body: JSON.stringify(input),
    });
  }

  public logout(): Promise<{ logout: boolean }> {
    return this.request<{ logout: boolean }>('/member/logout', {
      method: 'POST',
    });
  }
}

export default AuthService;
