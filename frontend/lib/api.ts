const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api";

interface RequestOptions extends RequestInit {
  token?: string;
}

class ApiClient {
  private baseUrl: string;

  constructor(baseUrl: string) {
    this.baseUrl = baseUrl;
  }

  private async request<T>(
    endpoint: string,
    options: RequestOptions = {}
  ): Promise<T> {
    const { token, ...fetchOptions } = options;

    const headers: Record<string, string> = {
      "Content-Type": "application/json",
    };

    if (token) {
      headers["Authorization"] = `Bearer ${token}`;
    }

    const response = await fetch(`${this.baseUrl}${endpoint}`, {
      ...fetchOptions,
      headers,
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Something went wrong");
    }

    return data;
  }

  // Auth endpoints
  async register(name: string, email: string, password: string) {
    return this.request("/auth/register", {
      method: "POST",
      body: JSON.stringify({ name, email, password }),
    });
  }

  async login(email: string, password: string) {
    return this.request("/auth/login", {
      method: "POST",
      body: JSON.stringify({ email, password }),
    });
  }

  async getProfile(token: string) {
    return this.request("/auth/profile", { token });
  }

  // Perfume endpoints
  async getPerfumes(params: Record<string, any> = {}) {
    const queryString = new URLSearchParams(params).toString();
    const endpoint = `/perfumes${queryString ? `?${queryString}` : ""}`;
    return this.request(endpoint);
  }

  async getPerfumeById(id: string) {
    return this.request(`/perfumes/${id}`);
  }

  async getFeaturedPerfumes() {
    return this.request("/perfumes/featured");
  }

  // Cart endpoints
  async getCart(token: string) {
    return this.request("/cart", { token });
  }

  async addToCart(
    token: string,
    perfumeId: string,
    size: string,
    quantity: number = 1
  ) {
    return this.request("/cart/add", {
      method: "POST",
      token,
      body: JSON.stringify({ perfumeId, size, quantity }),
    });
  }

  async updateCartItem(token: string, itemId: string, quantity: number) {
    return this.request("/cart/update", {
      method: "PUT",
      token,
      body: JSON.stringify({ itemId, quantity }),
    });
  }

  async removeFromCart(token: string, itemId: string) {
    return this.request(`/cart/remove/${itemId}`, {
      method: "DELETE",
      token,
    });
  }

  async clearCart(token: string) {
    return this.request("/cart/clear", {
      method: "DELETE",
      token,
    });
  }
}

export const apiClient = new ApiClient(API_URL);
