export type Review = {
        user: string;
        rating: number;
        comment: string;
};

export type Product = {
        id: number | string;
        name: string;
        category?: string;
        price: number;
        description_short?: string;
        description_long?: string;
        reviews?: Review[];
        image?: string; // path or URL
};
