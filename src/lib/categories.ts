import { PlaceHolderImages } from "./placeholder-images";

export type Category = {
  id: string;
  name: string;
  imageUrl: string;
  imageHint: string;
};

const categoryDetails = [
    { id: 'cat1', name: 'Fruits' },
    { id: 'cat2', name: 'Vegetables' },
    { id: 'cat3', name: 'Dairy' },
    { id: 'cat4', name: 'Bakery' },
];

export const categories: Category[] = categoryDetails.map(c => {
    const placeholder = PlaceHolderImages.find(img => img.id === c.id);
    return {
        ...c,
        imageUrl: placeholder?.imageUrl || '',
        imageHint: placeholder?.imageHint || '',
    }
});
