export type SupplementProduct = {
  id: number;
  price: number;
  type: string
  supplement: {
    id: number;
    title: string;
    type: string;
  };
};

export type props = {
  fid: number,
}

export type Product = { id: number, image: string, price: number, description: string, title: string }

export type Choicespros = {
  sid: number;
}

export type TrackedOrderItem = {
  id: number;
  title: string;
  quantity: number;
};

export type Category = {
  id: number;
  title: string;
  avatar: string;
};
export type CategoriesProps = {
  setSid: (id: number) => void;
};

export type orderitem = {
  cartId: string,
  foodId: number,
  image: string,
  name: string
  quantity: number,
  price: number,
  options: SupplementProduct[],
  note: string,
  total: number,
}

export type countActions = {
  counter: number;
  note: string;
  setNote: (val: string) => void;
  increment: () => void;
  decrement: () => void;
  reset: () => void;
};

export type OrderStatusEvent = {
  sessionId: number;
  orderStatusAndIds: OrderStatus[];
};

export type OrderStatus = {
  orderId: number;
  status: string;
  message: string;
  type: string;
  tableName: string | null;
};

export type OrderStatusStore = {
  sessionId: string | null;
  orders: OrderStatus[];
  setSession: (sessionId: string | null) => void;
  updateOrders: (orders: OrderStatus) => void;
  clearOrders: () => void;
};



export type chat = {
  id: string | number,
  role: "user" | "assistant",
  content: string,
  pending?: boolean,
}

export type ResponseTable = {
  id: number,
  name: string,
  status: boolean,
  needAttention: boolean,
}
export type OrederActions = {
  total: number;
  items: orderitem[];
  cartTotal: number;
  tableId: number;
  addItem: (item: orderitem) => void;
  remouveItem: (wanted: orderitem) => void;
  updateItem: (item: orderitem, num: number) => void;

  createOrderItem: (c: Product) => void;
  setTable: (id: number) => void;
  handleCartAdd: (item: orderitem) => void;
  resetorder: () => void;
  handleCartMin: (item: orderitem) => void;
  submit: (setOpen: React.Dispatch<React.SetStateAction<boolean>>) => void;
  dinIn: () => void;
  takeAway: () => void;
  type: string;
}
