class ExternalApi {
  constructor(baseURL) {
    this.baseURL = baseURL;
  }

  async fetch(path, params = {}) {
    const url = new URL(path, this.baseURL);
    Object.entries(params).forEach(([k, v]) => url.searchParams.append(k, v));

    const res = await fetch(url.toString());
    if (!res.ok) throw new Error(`HTTP ${res.status} from ${url}`);
    return res.json();
  }
}

module.exports = ExternalApi;
