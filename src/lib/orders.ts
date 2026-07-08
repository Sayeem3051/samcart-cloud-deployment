export type OrderStatus = "Processing" | "Shipped" | "Out for delivery" | "Delivered";

export type Order = {
  id: string;
  date: string;
  status: OrderStatus;
  total: number;
  destination: string;
  carrier: string;
  trackingCode: string;
  timeline: { label: string; timestamp: string; detail: string; done: boolean }[];
};

export const orders: Order[] = [
  {
    id: "SC-A12F-9C1B",
    date: "2026-07-05",
    status: "Processing",
    total: 1789,
    destination: "New York, NY 10012",
    carrier: "SamCart Logistics",
    trackingCode: "SCL-2048-AX19",
    timeline: [
      {
        label: "Order placed",
        timestamp: "2026-07-05 10:22",
        detail: "We received your order and confirmed inventory.",
        done: true,
      },
      {
        label: "Processing",
        timestamp: "2026-07-05 10:34",
        detail: "Your components are being picked and prepared.",
        done: true,
      },
      {
        label: "Shipped",
        timestamp: "Pending",
        detail: "A carrier scan will appear once dispatched.",
        done: false,
      },
      {
        label: "Out for delivery",
        timestamp: "Pending",
        detail: "Courier is on the way to your destination.",
        done: false,
      },
      {
        label: "Delivered",
        timestamp: "Pending",
        detail: "Delivered to your address.",
        done: false,
      },
    ],
  },
  {
    id: "SC-19BC-02AD",
    date: "2026-06-18",
    status: "Delivered",
    total: 589,
    destination: "Brooklyn, NY 11201",
    carrier: "SamCart Logistics",
    trackingCode: "SCL-1042-ZP77",
    timeline: [
      {
        label: "Order placed",
        timestamp: "2026-06-18 08:10",
        detail: "We received your order and confirmed inventory.",
        done: true,
      },
      {
        label: "Processing",
        timestamp: "2026-06-18 08:40",
        detail: "Your order was prepared for dispatch.",
        done: true,
      },
      {
        label: "Shipped",
        timestamp: "2026-06-18 14:05",
        detail: "Package accepted by carrier.",
        done: true,
      },
      {
        label: "Out for delivery",
        timestamp: "2026-06-20 09:12",
        detail: "Courier is on the way.",
        done: true,
      },
      {
        label: "Delivered",
        timestamp: "2026-06-20 13:48",
        detail: "Delivered and confirmed.",
        done: true,
      },
    ],
  },
];

export function findOrder(id: string): Order | undefined {
  return orders.find((order) => order.id.toLowerCase() === id.toLowerCase());
}
