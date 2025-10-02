import { PlaceHolderImages } from "./placeholder-images";

export type Product = {
  id: string;
  name: string;
  category: string;
  price: number;
  imageUrl: string;
  imageHint: string;
  description: string;
  originalPrice?: number;
};

const productDetails = [
    { id: '1', name: 'Fresh Apple', category: 'Fruits', price: 2.50, description: "Crisp and juicy Red Delicious apples, perfect for a healthy snack.", originalPrice: 3.00 },
    { id: '2', name: 'Banana Bunch', category: 'Fruits', price: 1.99, description: "A bunch of ripe, sweet bananas, packed with potassium." },
    { id: '3', name: 'Sourdough Bread', category: 'Bakery', price: 4.99, description: "Artisanal sourdough bread with a tangy flavor and chewy crust.", originalPrice: 5.50 },
    { id: '4', name: 'Organic Milk', category: 'Dairy', price: 3.79, description: "A half-gallon of fresh, organic whole milk." },
    { id: '5', name: 'Free-Range Eggs', category: 'Dairy', price: 5.29, description: "One dozen large brown free-range eggs.", originalPrice: 6.00 },
    { id: '6', name: 'Sharp Cheddar', category: 'Dairy', price: 6.49, description: "An 8oz block of aged sharp cheddar cheese." },
    { id: '7', name: 'Vine Tomatoes', category: 'Vegetables', price: 3.99, description: "Juicy tomatoes on the vine, bursting with flavor." },
    { id: '8', name: 'Romaine Lettuce', category: 'Vegetables', price: 2.79, description: "A crisp head of Romaine lettuce, perfect for salads and sandwiches.", originalPrice: 3.20 },
];

export const products: Product[] = productDetails.map(p => {
    const placeholder = PlaceHolderImages.find(img => img.id === p.id);
    return {
        ...p,
        imageUrl: placeholder?.imageUrl || '',
        imageHint: placeholder?.imageHint || '',
    }
});

export const getProductById = (id: string): Product | undefined => {
    return products.find(p => p.id === id);
}
