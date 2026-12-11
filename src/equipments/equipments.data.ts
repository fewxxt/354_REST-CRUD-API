export type EquipmentType = 'camera' | 'laptop' | 'sensor' | 'projector';
export type EquipmentStatus = 'available' | 'borrowed' | 'repair';

export type Equipment = {
    id: number;
    name: string;
    type: EquipmentType;
    status: EquipmentStatus;
    pricePerDay: number;
    year: number;
};

export const equipments: Equipment[] = [
    { id: 1, name: 'Sony Alpha A7 IV', type: 'camera', status: 'available', pricePerDay: 1200, year: 2566 },
    { id: 2, name: 'MacBook Pro 14 M3', type: 'laptop', status: 'borrowed', pricePerDay: 850, year: 2567 },
    { id: 3, name: 'DHT22 Temperature Sensor Kit', type: 'sensor', status: 'available', pricePerDay: 50, year: 2564 },
    { id: 4, name: 'Epson EB-X51 Projector', type: 'projector', status: 'available', pricePerDay: 500, year: 2563 },
    { id: 5, name: 'Canon EOS R6 Mark II', type: 'camera', status: 'repair', pricePerDay: 1100, year: 2565 },
    { id: 6, name: 'Dell XPS 15 9530', type: 'laptop', status: 'available', pricePerDay: 750, year: 2566 },
    { id: 7, name: 'Ultrasonic HC-SR04 Pack', type: 'sensor', status: 'available', pricePerDay: 40, year: 2562 },
    { id: 8, name: 'BenQ TH585P Gaming Projector', type: 'projector', status: 'borrowed', pricePerDay: 600, year: 2565 },
    { id: 9, name: 'ThinkPad X1 Carbon Gen 11', type: 'laptop', status: 'available', pricePerDay: 700, year: 2567 },
    { id: 10, name: 'LiDAR RPLIDAR A1M8', type: 'sensor', status: 'repair', pricePerDay: 350, year: 2566 },
];