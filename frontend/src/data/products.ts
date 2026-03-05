export interface StaticProduct {
    id: number;
    name: string;
    description: string;
    price: number;
    discountPrice?: number;
    stock: number;
    sku: string;
    packSize: string;
    weight: string;
    origin: string;
    imageUrl: string;
    isActive: boolean;
    features: string[];
}

export const products: StaticProduct[] = [
    {
        id: 1,
        name: 'Kala Namak Rice',
        description:
            'Heritage aromatic rice cultivated in the Indo-Gangetic plains. Naturally rich in Vitamin A, complete amino acids, and essential minerals. The only rice variety in the world with natural beta-carotene.',
        price: 249,
        discountPrice: 199,
        stock: 50,
        sku: 'KNR-500G',
        packSize: '500g',
        weight: '500g',
        origin: 'Gorakhpur, Uttar Pradesh',
        imageUrl: '/images/product-front-maroon.jpeg',
        isActive: true,
        features: ['Lab Verified', 'GI Tagged', 'Naturally Aromatic'],
    },
    {
        id: 2,
        name: 'Kala Namak Rice',
        description:
            'Our most popular pack. Heritage aromatic rice with a distinctive fragrance, mineral richness, and gentle texture. Seasonally grown once a year, minimally processed to retain natural character.',
        price: 449,
        discountPrice: 349,
        stock: 50,
        sku: 'KNR-1KG',
        packSize: '1 kg',
        weight: '1 kg',
        origin: 'Gorakhpur, Uttar Pradesh',
        imageUrl: '/images/product-both-green.jpeg',
        isActive: true,
        features: ['Lab Verified', 'GI Tagged', 'Naturally Aromatic', 'Best Value'],
    },
    {
        id: 3,
        name: 'Kala Namak Rice',
        description:
            'Family pack of ancient aromatic Kala Namak rice. Contains 7.16g protein per 100g with rare amino acids typically found only in animal proteins — ideal for vegan and plant-based diets.',
        price: 799,
        discountPrice: 599,
        stock: 50,
        sku: 'KNR-2KG',
        packSize: '2 kg',
        weight: '2 kg',
        origin: 'Gorakhpur, Uttar Pradesh',
        imageUrl: '/images/product-both-maroon.jpeg',
        isActive: true,
        features: ['Lab Verified', 'GI Tagged', 'Naturally Aromatic', 'Family Pack'],
    },
];
