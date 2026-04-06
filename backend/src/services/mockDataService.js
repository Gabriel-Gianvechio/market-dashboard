const marketService = require('./marketService');

/**
 * Mock data points — substitua por chamadas reais de API futuramente.
 * Cada grupo tem uma lista de ativos com valores realistas.
 */
const MOCK_ASSETS = {
  emergentes: [
    { name: 'Bovespa Futures (WIN)', value: 125840.0 },
    { name: 'Ibovespa Index', value: 129450.3 },
    { name: 'MXN Future', value: 18250.0 },
    { name: 'Shanghai Composite', value: 3047.6 },
  ],
  vix: [
    { name: 'VIX Index', value: 15.2 },
    { name: 'VXMT (Mini VIX Future)', value: 15.8 },
  ],
  futuros: [
    { name: 'S&P 500 Future (ES)', value: 5890.5 },
    { name: 'Nasdaq Future (NQ)', value: 20450.75 },
    { name: 'Crude Oil (CL)', value: 71.35 },
    { name: 'Gold (GC)', value: 2638.40 },
    { name: 'Euro FX (6E)', value: 1.052 },
  ],
};

/**
 * Aplica variacao aleatoria ao valor, simulando tick de mercado.
 */
function jitter(value, pct = 0.5) {
  const delta = value * (pct / 100);
  return +(value + (Math.random() * delta * 2 - delta)).toFixed(2);
}

/**
 * Estado mutavel com valores correntes — a cada fetch varia levemente.
 */
const state = {
  emergentes: MOCK_ASSETS.emergentes.map((a) => ({ ...a })),
  vix: MOCK_ASSETS.vix.map((a) => ({ ...a })),
  futuros: MOCK_ASSETS.futuros.map((a) => ({ ...a })),
};

/**
 * Fetches mock data com variacao simulada.
 *
 * Para integrar uma API real, substitua esse metodo por um
 * `fetch()` para a URL da API e adapte o formato de resposta.
 *
 * Exemplo com API real:
 *   async fetchReal(url) {
 *     const res = await fetch(url);
 *     return res.json();
 *   }
 */
async function fetchMockData(table) {
  const assets = state[table];

  // Aplica jitter em cada ativo
  const data = assets.map((asset) => {
    const jittered = jitter(asset.value);
    asset.value = jittered; // atualiza estado para proxima iteracao
    return { name: asset.name, value: jittered, timestamp: new Date() };
  });

  // Salva no banco
  const saved = [];
  for (const row of data) {
    const inserted = await marketService[table].insert(row);
    saved.push(inserted);
  }

  return saved;
}

async function fetchAllMockData() {
  const results = await Promise.all([
    fetchMockData('emergentes'),
    fetchMockData('vix'),
    fetchMockData('futuros'),
  ]);
  return { emergentes: results[0], vix: results[1], futuros: results[2] };
}

module.exports = { fetchMockData, fetchAllMockData };
