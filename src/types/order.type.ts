export interface OrderProductI {
  _id: string;
  title: string;
  imageCover: string;
}

export interface OrderCartItemI {
  _id: string;
  count: number;
  product: OrderProductI;
  price: number;
}

export interface OrderShippingAddressI {
  city: string;
  details: string;
  phone: string;
}

export interface OrderI {
  _id: string;
  cartItems: OrderCartItemI[];
  totalOrderPrice: number;
  paymentMethodType: string;
  isPaid: boolean;
  isDelivered: boolean;
  createdAt: string;
  shippingAddress: OrderShippingAddressI;
}
