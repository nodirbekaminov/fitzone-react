import { serverApi } from '../../lib/config';
import { OrderStatus } from '../../lib/enums/order.enum';
import {
  Order,
  OrderInquiry,
  OrderItemInput,
  OrderUpdateInput,
} from '../../lib/types/order';
import { CartItem } from '../context/CartContext';

class OrderService {
  private async request<T>(path: string, init: RequestInit = {}): Promise<T> {
    const response = await fetch(`${serverApi}${path}`, {
      ...init,
      credentials: 'include',
      headers: {
        ...(init.body ? { 'Content-Type': 'application/json' } : {}),
        ...init.headers,
      },
    });
    const payload = await response.json().catch(() => null);

    if (!response.ok) {
      throw new Error(
        payload?.message ||
          payload?.name ||
          `Order request failed (${response.status})`
      );
    }

    return payload as T;
  }

  public async createOrder(items: CartItem[]): Promise<Order> {
    const orderItems: OrderItemInput[] = items.map(({ product, quantity }) => ({
      itemQuantity: quantity,
      itemPrice: product.productPrice,
      productId: product._id,
    }));
    const response = await this.request<{ result: Order }>('/order/create', {
      method: 'POST',
      body: JSON.stringify(orderItems),
    });

    return response.result;
  }

  public getMyOrders(
    inquiry: OrderInquiry,
    signal?: AbortSignal
  ): Promise<Order[]> {
    const query = new URLSearchParams({
      page: String(inquiry.page),
      limit: String(inquiry.limit),
      orderStatus: inquiry.orderStatus || OrderStatus.PAUSE,
    });

    return this.request<Order[]>(`/order/all?${query.toString()}`, { signal });
  }

  public updateOrder(input: OrderUpdateInput): Promise<Order> {
    return this.request<Order>('/order/update', {
      method: 'POST',
      body: JSON.stringify(input),
    });
  }
}

export default OrderService;
