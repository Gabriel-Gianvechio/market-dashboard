const { fetchAllMockData } = require('./mockDataService');

const INTERVAL_MIN = process.env.FETCH_INTERVAL_MIN || 1;

let intervalId = null;

async function tick() {
  try {
    const data = await fetchAllMockData();
    console.log(
      `[scheduler @ ${new Date().toISOString()}] saved ${data.emergentes.length} emergentes, ${data.vix.length} vix, ${data.futuros.length} futuros`
    );
  } catch (err) {
    console.error('[scheduler] error:', err.message);
  }
}

function start() {
  if (intervalId) return;
  const ms = INTERVAL_MIN * 60 * 1000;
  console.log(`[scheduler] started — fetching every ${INTERVAL_MIN}min`);
  // Primeira execucao imediata
  tick();
  intervalId = setInterval(tick, ms);
}

function stop() {
  if (!intervalId) return;
  clearInterval(intervalId);
  intervalId = null;
  console.log('[scheduler] stopped');
}

module.exports = { start, stop, tick };
