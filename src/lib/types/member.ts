export interface Member {
  _id: string;
  memberType: 'USER' | 'ADMIN';
  memberStatus: 'ACTIVE' | 'BLOCK' | 'DELETE';
  memberNick: string;
  memberPhone: string;
  memberAddress?: string;
  memberDesc?: string;
  memberImage?: string;
  memberPoints: number;
  createdAt: string;
  updatedAt: string;
}
