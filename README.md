# Severius® — Estúdio de Software, Sistemas e IA Aplicada

Site interativo da Severius construído com estética editorial, narrativa em capítulos e microinterações, aplicando as skills de **GSAP**, **Three.js** e **Motion**.

## Como rodar localmente

```bash
npm ci
npm run dev
```

Abra `http://127.0.0.1:4320/`. A página da equipe fica em `/equipe`. No PowerShell, use `npm.cmd ci` e `npm.cmd run dev`.

Para testar o build em localhost, execute `npm run build` e `npm run serve`. O modo de desenvolvimento já serve os arquivos colocados em `public/assets/freefield/`. No modo build, compile novamente após atualizar os arquivos ou o manifesto.

Esta branch entrega a prévia em Vite. Os relatórios preservados em `evidence/`, `tasks/` e `work/` registram a versão anterior. As receitas de mídia ficam em [FREEFIELD_PROMPTS.md](FREEFIELD_PROMPTS.md).

## Pilha e aplicação das skills

- **GSAP (`ScrollTrigger`, `Observer`, `gsap.matchMedia`, `useGSAP`, `quickTo`) + Lenis**:
  - Showreel em 6 capítulos fixos (`Improviso`, `Sistema`, `Produtos`, `Sites`, `Mobile`, `Fim`) sincronizados com a rolagem e barra HUD (`01 / 06`).
  - Carrossel 3D interativo por arraste (`Observer`) e botões de teclado no capítulo `Sites`.
  - Indicador de progresso `[[ 000 ]] → [[ 100 ]]`, acesso a `/equipe` por clique e cursor customizado em ponteiros finos.
- **Three.js (`three` + `RoomEnvironment`)**:
  - Escultura **S 3D** em fita dupla metálica azul-cobalto, aço escovado e filete verde-lima com `InstancedMesh` (1 draw call para fragmentos), `ACESFilmicToneMapping`, `dpr <= 2`, pausa automática fora da tela/aba oculta, controle manual `Girar S`, alternância para a arte original (`/assets/hero-s.png`) e descarte completo de memória GPU.
- **Motion (`motion/react` + Motion Design System)**:
  - Tokens centralizados (`src/lib/motionTokens.ts`) para transições de showcases interativos, menu em tela cheia, abertura pulável por sessão (`sessionStorage`), formulário de diagnóstico local e deck 3D em `/equipe`.
- **Acessibilidade e fallbacks**:
  - Acordeão FAQ nativo com `<details>` e `::details-content`, botão para pausar movimento contínuo, respeito a `prefers-reduced-motion` e fallback automático para a arte original sem WebGL.
