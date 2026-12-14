import { serverApi } from '../../lib/config';
import { Product, ProductInquiry } from '../../lib/types/product';

export function getProductImageUrl(path?: string): string {
  if (!path) return '';
  if (/^https?:\/\//i.test(path)) return path;

  const normalizedPath = path.replace(/\\/g, '/');
  const uploadsIndex = normalizedPath.toLowerCase().lastIndexOf('/uploads/');
  const relativePath =
    uploadsIndex >= 0
      ? normalizedPath.slice(uploadsIndex + 1)
      : normalizedPath.replace(/^\/+/, '');

  return `${serverApi}/${relativePath}`;
}

class ProductService {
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
