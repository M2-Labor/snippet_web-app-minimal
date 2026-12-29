# web-app-minimal

![Banner](assets/banner.svg)

[![CI](https://github.com/M2-Labor/snippet_web-app-minimal/actions/workflows/ci.yml/badge.svg)](https://github.com/M2-Labor/snippet_web-app-minimal/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE) ![JavaScript](https://img.shields.io/badge/JavaScript-node-F7DF1E?logo=javascript&logoColor=black) ![HTML](https://img.shields.io/badge/HTML5-orange?logo=html5&logoColor=white) ![Python](https://img.shields.io/badge/Python-3.12-3776AB?logo=python&logoColor=white) ![Tests](https://img.shields.io/badge/tests-6%20passed-brightgreen)

Página **HTML + JavaScript** mínima com validação e testes (Node `node:test`,
sem dependências): calcula vencimento em dias úteis pulando fins de semana e
feriados. Cobre "noções de desenvolvimento web" e JavaScript.

## Em 30 segundos

- **Problema:** validar um formulário simples e a regra de dias úteis no navegador.
- **Decisão:** lógica pura em `app.js` (testável no Node) + formulário HTML acessível (`aria-live`).
- **Prova:** 6 testes em `node --test` e página servida por `python run.py`.
- **Limitação:** não tem backend/autenticação/persistência; foco didático em web minimal.

## Como rodar

```bash
python run.py      # abre http://localhost:8000
```

Testes:

```bash
node --test
```

## O que prova

- HTML semântico + acessibilidade básica (`label`, `aria-live`)
- JavaScript com validação de entrada e função pura
- 6 testes automatizados com o runner nativo do Node (sem npm install)
- 1 comando para servir localmente

## Output esperado

```text
$ node --test
ok 1 - sexta + 1 dia util vira segunda
ok 2 - pula feriado no meio do intervalo
ok 3 - inicio no sabado conta a partir de segunda
ok 4 - dois dias uteis
ok 5 - dias invalidos levantam erro
ok 6 - data invalida levanta erro
```

## Limitação

Sem backend, framework ou build. Próximo passo: expor a mesma regra via API
(ver snippet `api-rest-get`) e carregar os feriados de uma fonte de dados.
