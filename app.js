/* Prazo em dias úteis: lógica pura + integração mínima com o formulário. */

function calcularPrazo(dataIso, diasUteis, feriados = []) {
  const dias = Number(diasUteis);
  if (!Number.isInteger(dias) || dias < 1) {
    throw new Error("dias_uteis deve ser >= 1");
  }
  if (!/^\d{4}-\d{2}-\d{2}$/.test(dataIso)) {
    throw new Error("data inválida");
  }
  const feriadosSet = new Set(feriados);
  const cursor = new Date(`${dataIso}T00:00:00Z`);
  let restantes = dias;

  while (restantes > 0) {
    cursor.setUTCDate(cursor.getUTCDate() + 1);
    const diaSemana = cursor.getUTCDay();
    const iso = cursor.toISOString().slice(0, 10);
    if (diaSemana !== 0 && diaSemana !== 6 && !feriadosSet.has(iso)) {
      restantes -= 1;
    }
  }
  return cursor.toISOString().slice(0, 10);
}

if (typeof module !== "undefined" && module.exports) {
  module.exports = { calcularPrazo };
}

if (typeof document !== "undefined") {
  const form = document.getElementById("prazo-form");
  const resultado = document.getElementById("resultado");
  if (form && resultado) {
    form.addEventListener("submit", (evento) => {
      evento.preventDefault();
      try {
        const data = document.getElementById("data").value;
        const dias = document.getElementById("dias").value;
        const feriados = document
          .getElementById("feriados")
          .value.split(",")
          .map((f) => f.trim())
          .filter(Boolean);
        resultado.textContent = `Vencimento: ${calcularPrazo(data, dias, feriados)}`;
      } catch (erro) {
        resultado.textContent = `Erro: ${erro.message}`;
      }
    });
  }
}
