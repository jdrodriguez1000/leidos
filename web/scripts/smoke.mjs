// Prueba de humo: guarda un dato de prueba en la app publicada y lo vuelve a leer.
// Uso: npm run smoke -- <dirección sin barra final>
class SmokeError extends Error {}

async function call(url, options) {
  try {
    return await fetch(url, { ...options, signal: AbortSignal.timeout(15_000) });
  } catch (error) {
    const reason = error.cause?.code ?? error.name;
    throw new SmokeError(`no respondió ${url} (${reason})`);
  }
}

async function smoke(address) {
  if (!address) throw new SmokeError("falta la dirección: npm run smoke -- <dirección>");

  const note = `humo ${new Date().toISOString()}`;
  const saved = await call(`${address}/api/checks`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ note }),
  });
  if (saved.status !== 201) throw new SmokeError(`guardar respondió ${saved.status}, se esperaba 201`);
  const { id } = await saved.json().catch(() => ({}));
  if (!Number.isInteger(id)) throw new SmokeError("guardar no devolvió un número de dato");

  const read = await call(`${address}/api/checks/${id}`);
  if (read.status !== 200) throw new SmokeError(`leer el dato ${id} respondió ${read.status}, se esperaba 200`);
  const body = await read.json().catch(() => ({}));
  if (body.note !== note) throw new SmokeError(`la nota leída no coincide con la guardada (dato ${id})`);
}

try {
  await smoke(process.argv[2]);
  console.log("Prueba de humo: OK");
} catch (error) {
  console.log(`Prueba de humo: FALLÓ — ${error instanceof SmokeError ? error.message : `error inesperado: ${error}`}`);
  process.exitCode = 1;
}
