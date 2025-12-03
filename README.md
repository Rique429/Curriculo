# Calculadora Web (Cópia da Calculadora Básica do Windows)

Esta é uma implementação web responsiva da calculadora básica do Windows, construída com React, TypeScript e Vite. O projeto inclui suporte completo a teclado, operações sequenciais (soma, subtração, multiplicação e divisão), tratamento de divisão por zero e botões C/CE.

## Stack
- **Framework:** React 18 com TypeScript
- **Build:** Vite 5
- **Testes:** Vitest + Testing Library (React Testing Library + Jest DOM)
- **Empacotamento/Dev server:** Vite

## Pré-requisitos
- Node.js 18+ (recomendado)
- npm (ou pnpm/yarn, ajustando os comandos conforme a ferramenta escolhida)

## Como criar o projeto do zero
Caso queira recriar este projeto manualmente:

```bash
# dentro do diretório de trabalho
mkdir calculator-web && cd calculator-web
# criar package.json e instalar dependências
npm install
```
(Observação: em ambientes offline restritos, a instalação pode exigir um espelho do npm.)

## Como rodar localmente

```bash
cd calculator-web
npm install   # necessário apenas na primeira vez
npm run dev
```
Abra o navegador em [http://localhost:5173](http://localhost:5173).

Scripts principais definidos em `package.json`:
- `npm run dev` – servidor de desenvolvimento Vite
- `npm run build` – checagem TypeScript + build de produção
- `npm run preview` – pré-visualização do build
- `npm run test` – suíte de testes com Vitest

## Testes

```bash
npm run test
```
Os testes cobrem operações básicas, encadeadas, divisão por zero e botões C/CE. A suíte usa ambiente JSDOM e Jest DOM para asserções de acessibilidade.

## Build de homologação/produção

```bash
npm run build
npm run preview   # opcional para servir o build localmente
```
O build otimizado fica em `calculator-web/dist`.

## Deploy sugerido (exemplo: Vercel)
1. Crie uma conta em [Vercel](https://vercel.com/) e instale a CLI (`npm i -g vercel`) se preferir usar linha de comando.
2. Conecte seu repositório Git ao Vercel.
3. Configure:
   - **Framework Preset:** Vite
   - **Comando de build:** `npm run build`
   - **Diretório de saída:** `dist`
4. Publique; a Vercel gera uma URL pública. Novos commits no branch configurado disparam deploy automático.
5. Para rollback, use o painel de Deployments e promova uma versão anterior.

## Funcionalidades implementadas
- Layout inspirado na calculadora básica do Windows.
- Botões numéricos, operadores (+, -, ×, ÷), `=`, `C`, `CE`, vírgula/decimal e troca de sinal (±).
- Comportamento sequencial (avalia a operação ao escolher o próximo operador, em vez de respeitar precedência matemática completa).
- Suporte a teclado (números, `+`, `-`, `*`, `/`, `Enter`, `Esc`, `Backspace/Delete`, `,` ou `.`).
- Tratamento de divisão por zero com mensagem de erro.
- Limite de 12 dígitos com fallback para notação científica em resultados longos.
- Estilos responsivos para desktop e mobile.

## Possíveis melhorias futuras
- Modo científico (trigonometria, potência, raiz quadrada, memória).
- Histórico de operações.
- Tema escuro/alternância automática conforme o sistema.
- Animações de clique e sons opcionais.
- Internacionalização e formatação localizada de números.

## Estrutura de pastas
- `calculator-web/src/App.tsx` – componente principal da calculadora.
- `calculator-web/src/styles.css` – estilos globais e do layout da calculadora.
- `calculator-web/src/App.test.tsx` – testes automatizados.
- `calculator-web/src/main.tsx` – ponto de entrada React/Vite.
- `calculator-web/vite.config.ts` – configuração do Vite e Vitest.

## Homologação manual sugerida
- Verifique responsividade em desktop e mobile (layout não quebra, botões acessíveis).
- Teste teclado e cliques para todos os botões.
- Confirme operações básicas (soma, subtração, multiplicação, divisão) e cadeias (ex.: `2 + 3 × 4 =` mostra `20`).
- Valide divisão por zero exibe erro e impede travamentos.
- Assegure ausência de erros no console do navegador.
