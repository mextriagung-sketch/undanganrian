export interface GuestWish {
  id: string;
  name: string;
  wish: string;
  status: 'Hadir' | 'Ragu' | 'Tidak Hadir';
  timestamp: string;
}

export interface CountdownTime {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isOver: boolean;
}
