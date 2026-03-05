import api from './api';

export interface Product {
    id: number;
    name: string;
    description: string;
    price: number;
    discountPrice?: number;
    stock: number;
    sku: string;
    packSize: string;
    origin: string;
    imageUrl: string;
    isActive: boolean;
}

export const productService = {
    getAllProducts: async () => {
        const response = await api.get<Product[]>('/products');
        return response.data;
    },
    getProduct: async (id: number) => {
        const response = await api.get<Product>(`/products/${id}`);
        return response.data;
    },
};
