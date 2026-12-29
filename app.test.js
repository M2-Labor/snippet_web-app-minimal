const { test } = require("node:test");
const assert = require("node:assert/strict");

const { calcularPrazo } = require("./app.js");

test("sexta + 1 dia util vira segunda", () => {
  assert.equal(calcularPrazo("2026-12-04", 1), "2026-12-07");
});

test("pula feriado no meio do intervalo", () => {
  assert.equal(calcularPrazo("2026-12-07", 1, ["2026-12-08"]), "2026-12-09");
});

test("inicio no sabado conta a partir de segunda", () => {
  assert.equal(calcularPrazo("2026-12-05", 1), "2026-12-07");
});

test("dois dias uteis", () => {
  assert.equal(calcularPrazo("2026-12-07", 2), "2026-12-09");
});

test("dias invalidos levantam erro", () => {
  assert.throws(() => calcularPrazo("2026-12-07", 0), /dias_uteis/);
});

test("data invalida levanta erro", () => {
  assert.throws(() => calcularPrazo("07/12/2026", 1), /data/);
});
