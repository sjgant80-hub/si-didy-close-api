// si-didy-close-api · Express HTTP wrapper around si-didy-close-sdk · MIT · AI-Native Solutions
import express from 'express';

const app = express();
app.use(express.json({ limit: '10mb' }));

app.get('/health', (_req, res) => res.json({ ok: true, tool: 'si-didy-close', version: '1.0.0' }));

app.post('/fresh', async (req, res) => {
  try {
    const { fresh } = await import('@ai-native-solutions/si-didy-close-sdk');
    const out = typeof fresh === 'function' ? await fresh(req.body) : { error: 'fresh not callable' };
    res.json(out);
  } catch (e) { res.status(500).json({ error: e.message }); }
});

app.post('/log', async (req, res) => {
  try {
    const { log } = await import('@ai-native-solutions/si-didy-close-sdk');
    const out = typeof log === 'function' ? await log(req.body) : { error: 'log not callable' };
    res.json(out);
  } catch (e) { res.status(500).json({ error: e.message }); }
});

app.post('/refresh', async (req, res) => {
  try {
    const { refresh } = await import('@ai-native-solutions/si-didy-close-sdk');
    const out = typeof refresh === 'function' ? await refresh(req.body) : { error: 'refresh not callable' };
    res.json(out);
  } catch (e) { res.status(500).json({ error: e.message }); }
});

app.post('/renderChain', async (req, res) => {
  try {
    const { renderChain } = await import('@ai-native-solutions/si-didy-close-sdk');
    const out = typeof renderChain === 'function' ? await renderChain(req.body) : { error: 'renderChain not callable' };
    res.json(out);
  } catch (e) { res.status(500).json({ error: e.message }); }
});

app.post('/drawSvg', async (req, res) => {
  try {
    const { drawSvg } = await import('@ai-native-solutions/si-didy-close-sdk');
    const out = typeof drawSvg === 'function' ? await drawSvg(req.body) : { error: 'drawSvg not callable' };
    res.json(out);
  } catch (e) { res.status(500).json({ error: e.message }); }
});

app.post('/renderSummary', async (req, res) => {
  try {
    const { renderSummary } = await import('@ai-native-solutions/si-didy-close-sdk');
    const out = typeof renderSummary === 'function' ? await renderSummary(req.body) : { error: 'renderSummary not callable' };
    res.json(out);
  } catch (e) { res.status(500).json({ error: e.message }); }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log('si-didy-close-api listening on :' + PORT));
