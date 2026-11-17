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
  setselectedChoices: React.Dispatch<React.SetStateAction<SupplementProduct[]>>
}

export type Choicespros = {
  sid: number;
  setFid: (value: number) => void;
}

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
    increment: () => void;
    decrement: () => void;
    reset: () => void;
};

export type chat = {
  id: string,
  role: string,
  content: string,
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
    tableId: number;
    addItem: (item: orderitem) => void;
    remouveItem: (wanted: orderitem) => void;
    hanleCartAdd: (item: orderitem) => void;
    hanleCartMin: (item: orderitem) => void;
    updateItem: (item: orderitem, num: number) => void;
    submit: (setOpen: React.Dispatch<React.SetStateAction<boolean>>) => void;
    setTable: (id: number) => void;
    dinIn: () => void;
    takeAway: () => void;
    type: string;
}
