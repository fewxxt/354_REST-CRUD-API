export type MenuCategory = 'rice' | 'noodle' | 'drink' | 'dessert';

export type Menu = {
    id: number;
    name: string;
    shop: string;
    category: MenuCategory;
    price: number;
    spicyLevel: number;
};

export const menus: Menu[] = [
    { id: 1, name: 'ข้าวกะเพราหมูสับไข่ดาว', shop: 'ครัวป้าสมศรี', category: 'rice', price: 55, spicyLevel: 3 },
    { id: 2, name: 'ก๋วยเตี๋ยวต้มยำหมูเด้ง', shop: 'ก๋วยเตี๋ยวเรือลุงรงค์', category: 'noodle', price: 50, spicyLevel: 4 },
    { id: 3, name: 'ข้าวหมูกรอบคั่วพริกเกลือ', shop: 'ครัวป้าสมศรี', category: 'rice', price: 65, spicyLevel: 2 },
    { id: 4, name: 'ชาเย็นนมสด', shop: 'หวานใจคาเฟ่', category: 'drink', price: 35, spicyLevel: 0 },
    { id: 5, name: 'บะหมี่เกี๊ยวหมูแดง', shop: 'ก๋วยเตี๋ยวเรือลุงรงค์', category: 'noodle', price: 50, spicyLevel: 1 },
    { id: 6, name: 'ข้าวไก่ทอดซอสน้ำปลา', shop: 'อร่อยล้ำข้าวแกง', category: 'rice', price: 60, spicyLevel: 1 },
    { id: 7, name: 'บัวลอยไข่หวาน', shop: 'หวานใจคาเฟ่', category: 'dessert', price: 40, spicyLevel: 0 },
    { id: 8, name: 'เส้นเล็กน้ำตกเนื้อเปื่อย', shop: 'ก๋วยเตี๋ยวเรือลุงรงค์', category: 'noodle', price: 60, spicyLevel: 3 },
    { id: 9, name: 'อเมริกาโน่เย็น', shop: 'หวานใจคาเฟ่', category: 'drink', price: 45, spicyLevel: 0 },
    { id: 10, name: 'ข้าวผัดปู', shop: 'อร่อยล้ำข้าวแกง', category: 'rice', price: 70, spicyLevel: 0 },
];