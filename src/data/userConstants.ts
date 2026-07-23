import libraAvatar from '../assets/images/libra_avatar_1784716064684.jpg';

export const LIBRA_AVATAR_URL = libraAvatar;

export const ADMIN_USER_PROFILE = {
  uid: 'admin-rasrixoxo-uid',
  email: 'rasrixoxo@bakerymanager.com',
  username: 'rasrixoxo',
  displayName: 'ราศรีตุลย์',
  role: 'admin' as const,
  photoURL: libraAvatar,
  createdAt: '2023-10-01T00:00:00.000Z',
};

export const STAFF_USER_PROFILE = {
  uid: 'demo-staff-uid',
  email: 'staff@bakerymanager.com',
  username: 'staff',
  displayName: 'พนักงานหน้าร้าน',
  role: 'staff' as const,
  photoURL: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=250',
  createdAt: '2023-10-15T00:00:00.000Z',
};
