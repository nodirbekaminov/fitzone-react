import { serverApi } from '../../lib/config';
import { getMediaUrl } from '../../lib/media';
import { Product, ProductInquiry } from '../../lib/types/product';

export const getProductImageUrl = getMediaUrl;

class ProductService {
  public async getProduct(
    productId: string,
    signal?: AbortSignal
  ): Promise<Product> {
    const response = await fetch(
      `${serverApi}/product/${encodeURIComponent(productId)}`,
      {
        credentials: 'include',
        signal,
      }
    );
    if (!response.ok) {
      throw new Error(`Product request failed (${response.status})`);
    }

    return (await response.json()) as Product;
  }

  public async getProducts(
    input: ProductInquiry,
    signal?: AbortSignal
  ): Promise<Product[]> {
    const query = new URLSearchParams({
      page: String(input.page),
      limit: String(input.limit),
      order: input.order,
    });

    if (input.productCollection) {
      query.set('productCollection', input.productCollection);
    }
    if (input.search) query.set('search', input.search);

    const response = await fetch(
      `${serverApi}/product/all?${query.toString()}`,
      {
        signal,
      }
    );
    if (!response.ok) {
      throw new Error(`Product request failed (${response.status})`);
    }

    return (await response.json()) as Product[];
  }
}

export default ProductService;
