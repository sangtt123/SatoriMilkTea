
import { Product, Testimonial } from './types';

export const PRODUCTS: Product[] = [
    // TRÀ SỮA
    {
        id: 1,
        name: "Trà sữa Satori truyền thống",
        category: "Trà Sữa",
        price: 12000,
        priceL: 15000,
        description: "Vị trà sữa đặc trưng làm nên tên tuổi Satori, đậm đà và béo ngậy.",
        image: "https://images.unsplash.com/photo-1551024601-bec78aea704b?q=80&w=400&h=500&auto=format&fit=crop",
        tags: ["Bán Chạy"]
    },
    {
        id: 2,
        name: "HTS kem trứng dừa nướng",
        category: "Trà Sữa",
        price: 20000,
        priceL: 24000,
        description: "Sự kết hợp hoàn hảo giữa Hồng Trà Sữa và lớp kem trứng dừa nướng thơm lừng.",
        image: "https://images.unsplash.com/photo-1594631252845-29fc4cc8cde9?q=80&w=400&h=500&auto=format&fit=crop",
        tags: ["Đề Xuất"]
    },
    {
        id: 3,
        name: "Sữa tươi TCĐĐ kem trứng dừa nướng",
        category: "Trà Sữa",
        price: 25000,
        priceL: 29000,
        description: "Sữa tươi trân châu đường đen nâng cấp với lớp kem trứng dừa nướng đặc biệt.",
        image: "https://images.unsplash.com/photo-1551024601-bec78aea704b?q=80&w=400&h=500&auto=format&fit=crop",
        tags: ["Hot"]
    },
    // TRÀ TRÁI CÂY
    {
        id: 4,
        name: "Trà Đào Cam Sả",
        category: "Trà Trái Cây",
        price: 23000,
        description: "Thức uống giải nhiệt quốc dân với miếng đào giòn và hương sả thơm nồng.",
        image: "https://images.unsplash.com/photo-1558160074-4d7d8bdf4256?q=80&w=400&h=500&auto=format&fit=crop",
        tags: ["Thanh Mát"]
    },
    {
        id: 5,
        name: "Trà Vải Thiều",
        category: "Trà Trái Cây",
        price: 21000,
        description: "Vị vải ngọt thanh kết hợp cùng trà cao nguyên mát lạnh.",
        image: "https://images.unsplash.com/photo-1556679343-c7306c1976bc?q=80&w=400&h=500&auto=format&fit=crop",
        tags: ["Yêu Thích"]
    },
    {
        id: 6,
        name: "Trà Ổi Hồng",
        category: "Trà Trái Cây",
        price: 19000,
        description: "Hương thơm quyến rũ của ổi hồng tươi, thức uống mới đầy năng lượng.",
        image: "https://images.unsplash.com/photo-1551024601-bec78aea704b?q=80&w=400&h=500&auto=format&fit=crop",
        tags: ["New"]
    },
    // CAFE
    {
        id: 7,
        name: "Cafe Muối",
        category: "Cafe",
        price: 15000,
        description: "Hương vị cafe muối đặc sản Cố đô, mặn béo đậm đà.",
        image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?q=80&w=400&h=500&auto=format&fit=crop",
        tags: ["Huế Special"]
    },
    {
        id: 8,
        name: "Cf kem trứng dừa nướng",
        category: "Cafe",
        price: 23000,
        description: "Sáng tạo mới kết hợp cafe phin và kem trứng dừa nướng béo ngậy.",
        image: "https://images.unsplash.com/photo-1553177595-4de2bb0842b9?q=80&w=400&h=500&auto=format&fit=crop",
        tags: ["Đề Xuất"]
    },
    // LATTÉ & YOGURT
    {
        id: 9,
        name: "Matcha Latte Đậu Hũ",
        category: "Latte & Yogurt",
        price: 25000,
        priceL: 29000,
        description: "Matcha Nhật Bản kết hợp cùng đậu hũ non mềm mịn, tan chảy.",
        image: "https://images.unsplash.com/photo-1515823064-d6e0c04616a7?q=80&w=400&h=500&auto=format&fit=crop",
        tags: ["Unique"]
    },
    {
        id: 10,
        name: "Mãng Cầu Đá Tuyết",
        category: "Đá Tuyết",
        price: 27000,
        description: "Mãng cầu xiêm tươi xay nhuyễn mát lạnh, chua ngọt hài hòa.",
        image: "https://images.unsplash.com/photo-1553177595-4de2bb0842b9?q=80&w=400&h=500&auto=format&fit=crop",
        tags: ["Giải Nhiệt"]
    }
];

export const TESTIMONIALS: Testimonial[] = [
    {
        id: 1,
        name: "Nguyễn Văn Hùng",
        comment: "Tìm được vị trà chuẩn Bảo Lộc giữa lòng Sài Gòn thật khó, nhưng Satori đã làm được. Rất ấn tượng!",
        avatar: "https://i.pravatar.cc/150?u=hung",
        rating: 5
    },
    {
        id: 2,
        name: "Lê Thị Mai",
        comment: "Cách quán decor bằng nón lá và tre nứa rất Việt Nam, cảm giác rất gần gũi khi ghé mua mang đi.",
        avatar: "https://i.pravatar.cc/150?u=mai",
        rating: 5
    },
    {
        id: 3,
        name: "Trần Minh Tâm",
        comment: "Trà sen rất thơm, hạt sen bùi. Đóng gói bằng túi giấy thân thiện môi trường, rất đáng khen.",
        avatar: "https://i.pravatar.cc/150?u=tam",
        rating: 4
    }
];
