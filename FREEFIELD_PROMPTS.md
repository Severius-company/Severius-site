# Receitas Freefield (`neuregex/freefield`) para o Site da Severius

Este guia traz os prompts e parâmetros prontos para os apps oficiais do [Freefield](https://github.com/neuregex/freefield) (`cinema-studio`, `cinema-video`, `create-image` e `morph`) para gerar imagens e loops de vídeo no estilo da Severius (azul-cobalto metálico, aço escovado, obsidiana e filete verde-lima `#9EFF00`).

## Por que precisa de GPU dedicada ou nuvem

O Freefield executa workflows do ComfyUI com modelos abertos pesados:
- **Imagens (`create-image` / `cinema-studio` — FLUX 3 Image Klein int8):** 11 GB a 18 GB de VRAM em GPU NVIDIA (CUDA 13).
- **Vídeos (`cinema-video` / `morph` — LTX-2.5):** até ~44 GB de VRAM (recomendado L40S 48 GB no RunPod, Vast.ai ou Modal).

Em Mac Apple Silicon sem GPU NVIDIA, o caminho recomendado pelo próprio repositório é subir o template de 1 clique no **RunPod** ou **Vast.ai** (ou rodar no **Modal** / PC com placa NVIDIA 24 GB+).

## Como ativar automaticamente no site local

1. Gere os arquivos no Freefield usando as receitas abaixo.
2. Salve os arquivos em `public/assets/freefield/`.
3. Atualize `public/assets/freefield/manifest.json` com os caminhos relativos (exemplo):

```json
{
  "heroVideo": "/assets/freefield/hero-loop.mp4",
  "heroImage": "/assets/freefield/hero-studio.webp",
  "equipeVideo": "/assets/freefield/equipe-loop.mp4",
  "showcaseMedia": {
    "pulso": "/assets/freefield/pulso-bg.webp",
    "severius-ai": "/assets/freefield/severius-ai-bg.webp"
  }
}
```

O site carrega o manifesto automaticamente, respeita `prefers-reduced-motion`, obedece ao botão **Pausar movimento** e mantém a arte original + cena Three.js 3D como fallback.

---

## Receita 1 — Vídeo ambiente do Hero (`cinema-video`)

- **App Freefield:** `cinema-video` (FLUX 3 Image Klein + LTX-2.5)
- **Destino:** `public/assets/freefield/hero-loop.mp4`
- **Scene (Prompt):**
  `A sculptural liquid-metal S-shaped ribbon suspended in a matte obsidian void, brushed titanium steel fused with deep cobalt blue glass and a razor-thin neon lime rim highlight (#9EFF00), subtle volumetric dust particles drifting slowly, ultra-clean Swiss luxury tech aesthetic, high contrast, no text, no watermark`
- **Camera move:** `Slow Orbit` ou `Static + Subtle Push In`
- **Aspect ratio:** `16:9` (1344×768)

## Receita 2 — Imagem editorial do capítulo Sistema (`cinema-studio`)

- **App Freefield:** `cinema-studio` (FLUX 3 Image Klein)
- **Destino:** `public/assets/freefield/hero-studio.webp`
- **Scene (Prompt):**
  `Macro architectural studio photograph of an interlocking cobalt blue anodized aluminum and brushed dark steel S-curve sculpture resting on matte black basalt, crisp neon lime edge reflection, dramatic rim lighting, shallow depth of field, minimal editorial tech house art direction, no text`
- **Aspect ratio:** `16:9` (2K)

## Receita 3 — Transição Improviso → Sistema (`morph`)

- **App Freefield:** `morph` (FLUX 3 Image Klein + LTX-2.5 transition LoRA)
- **Destino:** `public/assets/freefield/virada-morph.mp4`
- **Input image:** `/assets/hero-s.png`
- **Target instruction:**
  `Scattered translucent dark glass shards and wireframes magnetically snap together into a sleek monolithic cobalt-blue and brushed-titanium S emblem glowing with a subtle lime rim in a dark studio`

## Receita 4 — Fundo 3D da página `/equipe` (`cinema-video`)

- **App Freefield:** `cinema-video`
- **Destino:** `public/assets/freefield/equipe-loop.mp4`
- **Scene (Prompt):**
  `Minimal dark architectural glass corridor with subtle volumetric cobalt blue light beams and floating geometric prisms, calm precision engineering atmosphere, slow smooth glide, matte obsidian shadows, no people, no text`
- **Camera move:** `Slow Dolly Forward`

## Receita 5 — Fundos editoriais dos Showcases (`create-image`)

- **App Freefield:** `create-image` (FLUX 3 Image Klein, sem upsampler se quiser velocidade)
- **Pulso Operacional (`pulso-bg.webp`):**
  `Abstract dark sapphire glass waves and crisp luminous data rails aligned in a minimalist Swiss grid on deep obsidian background, subtle depth of field, high-end software studio visual, no text`
- **Severius AI (`severius-ai-bg.webp`):**
  `Minimalist dark studio render of luminous lime-green and cobalt-blue optical fiber nodes converging into a precision crystalline core, dark matte background, architectural lighting, no text`
