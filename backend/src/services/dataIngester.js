const ExternalApi = require('./externalApi');
const marketService = require('./marketService');

/**
 * DataIngestor — ponto de integracao com APIs externas de mercado.
 *
 * Substitua os stubs abaixo pelas URLs reais das suas APIs
 * (e.g. Yahoo Finance, Alpha Vantage, Binance, etc).
 *
 * Para habilitar, chame ingestor.start() com um setInterval.
 */
class DataIngestor {
  constructor() {
    // Exemplo: this.emergentesApi = new ExternalApi('https://api.example.com/v1');
    this.emergentesApi = null;
    this.vixApi = null;
    this.futurosApi = null;
  }

  async ingestEmergentes() {
    if (!this.emergentesApi) {
      console.warn('[ingester] emergentes API not configured, skipping');
      return;
    }
    const data = await this.emergentesApi.fetch('/emergentes');
    return marketService.emergentes.insert({ name: data.name, value: data.value });
  }

  async ingestVix() {
    if (!this.vixApi) {
      console.warn('[ingester] vix API not configured, skipping');
      return;
    }
    const data = await this.vixApi.fetch('/vix');
    return marketService.vix.insert({ name: data.name, value: data.value });
  }

  async ingestFuturos() {
    if (!this.futurosApi) {
      console.warn('[ingester] futuros API not configured, skipping');
      return;
    }
    const data = await this.futurosApi.fetch('/futuros');
    return marketService.futuros.insert({ name: data.name, value: data.value });
  }

  /**
   * Inicia ingestao periodica (intervalo em ms, padrao: 60s).
   */
  start(intervalMs = 60_000) {
    console.log(`[ingester] started with ${intervalMs}ms interval`);
    setInterval(async () => {
      await Promise.allSettled([
        this.ingestEmergentes(),
        this.ingestVix(),
        this.ingestFuturos(),
      ]);
    }, intervalMs);
  }
}

module.exports = new DataIngestor();
