
export interface Product {
  id: number;
  name: string;
  category: 'Trà Sữa' | 'Trà Trái Cây' | 'Cafe' | 'Đá Tuyết' | 'Latte & Yogurt';
  price: number; // Giá size nhỏ nhất hoặc duy nhất
  priceL?: number; // Giá size L (nếu có)
  description: string;
  image: string;
  tags: string[];
}

export interface Testimonial {
  id: number;
  name: string;
  comment: string;
  avatar: string;
  rating: number;
}
