export interface CheckoutRequest {
    guestEmail: string;
    guestPhone: string;
    shippingAddress: {
        fullName: string;
        street: string;
        city: string;
        state: string;
        zipCode: string;
        phone: string;
    };
    paymentMethod: 'COD' | 'RAZORPAY';
    items: {
        productId: number;
        quantity: number;
    }[];
}
