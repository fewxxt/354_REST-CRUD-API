export type BookingRoom = 'R301' | 'R302' | 'R401' | 'R402';

export type Booking = {
    id: number;
    room: BookingRoom;
    bookedBy: string;
    date: string;
    startHour: number;
    hours: number;
};

export const bookings: Booking[] = [
    { id: 1, room: 'R301', bookedBy: 'สมชาย ใจดี', date: '2026-12-10', startHour: 9, hours: 2 },
    { id: 2, room: 'R302', bookedBy: 'วิภาดา ศรีสุข', date: '2026-12-10', startHour: 13, hours: 3 },
    { id: 3, room: 'R401', bookedBy: 'กิตติพงษ์ ทองแท้', date: '2026-12-11', startHour: 10, hours: 2 },
    { id: 4, room: 'R402', bookedBy: 'นภาพร มั่นคง', date: '2026-12-11', startHour: 14, hours: 1 },
    { id: 5, room: 'R301', bookedBy: 'ธีรวัฒน์ พงษ์พัฒน์', date: '2026-12-12', startHour: 8, hours: 4 },
    { id: 6, room: 'R302', bookedBy: 'อารียา รุ่งเรือง', date: '2026-12-12', startHour: 15, hours: 2 },
    { id: 7, room: 'R401', bookedBy: 'สมชาย ใจดี', date: '2026-12-13', startHour: 11, hours: 2 },
    { id: 8, room: 'R402', bookedBy: 'ณัฐพล เจริญสุข', date: '2026-12-13', startHour: 16, hours: 2 },
    { id: 9, room: 'R301', bookedBy: 'ปิยะธิดา สุขสวัสดิ์', date: '2026-12-14', startHour: 9, hours: 3 },
    { id: 10, room: 'R302', bookedBy: 'จักรินทร์ วัฒนากูล', date: '2026-12-14', startHour: 13, hours: 2 },
];