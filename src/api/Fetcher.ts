export class Fetcher {
  private readonly baseUrl: string;
  private readonly token: string;

  constructor(baseUrl: string, token: string) {
    this.baseUrl = baseUrl;
    this.token = token;
  }

  async fetch<T>(
    endpoint: string,
    queryParams?: Record<string, string>,
  ): Promise<T> {
    const params = new URLSearchParams(queryParams);
    const url = `${this.baseUrl}${endpoint}${params.size ? `?${params.toString()}` : ''}`;

    const response = await fetch(url, {
      headers: {
        Authorization: `Bearer ${this.token}`,
        'Content-Type': 'application/json',
      },
    });

    if (!response.ok) {
      throw new Error(`API Error: ${response.status}`);
    }

    return response.json();
  }
}
