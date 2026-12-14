export type Product = {
  id: string;
  name: string;
  image: string;
  category_id: string; // matches Category.id
  quantity: string;
  price: number; // ₹ added in the UI
};
