# 🏫 App PLAc Anos Iniciais (v5.0) — Português Língua de Acolhimento, DUA 3.0 & Sequências Didáticas

> **Aplicativo Web / PWA Offline-First com 6 Jogos Interativos, Módulo de Formação Docente (4h) e 4 Sequências Didáticas Práticas Alinhadas à BNCC para Crianças Migrantes Hispanofalantes (1º ao 5º ano).**

---

## 📌 Visão Geral do Aplicativo

Este repositório reúne um ecossistema pedagógico completo fundamentado no **Português como Língua de Acolhimento (PLAc)**, no **Desenho Universal para a Aprendizagem (DUA 3.0)** e na **Interculturalidade Crítica**.

---

## 🎮 1. Central de Jogos Interativos (`/jogos/`)

Cada subjogo possui navegação independente com **botão de retorno à central (`index.html`)** e barra rápida de navegação entre os demais jogos:

1. **🔊 Vila dos Sons Fonéticos (`/jogos/sons/index.html`)**
   - Treino auditivo contra desnasalização (ditongo *ÃO* em *pão* vs *pau*).
   - Oposição labiodental/bilabial (/V/ vs /B/: *vaca* vs *baca*).
   - Fricativa sonora /Z/ ("Som da abelhinha Zuzu": *casa* [z] vs *caça* [s]).
   - Vogais abertas e fechadas (/ɔ/ vs /o/: *avó* vs *avô*).

2. **🏰 Casa dos Artigos Heterogenéricos (`/jogos/heterogenericos/index.html`)**
   - Classificação tátil e sonora dos substantivos com inversão de gênero ES-PT (*o leite*, *a árvore*, *a cor*, *o sal*, *a mensagem*, *a viagem*).

3. **🧩 Quebra-Cabeça de Contrações Gramaticais (`/jogos/contracoes/index.html`)**
   - Animação de fusão e síntese de voz para contrações (*em + a = na*, *em + o = no*, *de + o = do*, *de + a = da*).

4. **🧠 Jogo dos Falsos Cognatos (`/jogos/falsosamigos/index.html`)**
   - Cartões com alertas visuais e sonoros para vocabulário com interferência semântica (*brincar*, *pasta*, *copo*, *sobrenome*).

5. **🛒 Feira do Mercado Intercultural (`/jogos/mercado/index.html`)**
   - PLAc + Matemática do 4º Ano: Simulador de compras em Reais (R$), troco, alimentos latinos e brasileiros (*arepa, empanada, coxinha, banana*) e diálogos em áudio pt-BR.

6. **🎲 Caminho do Acolhimento (`/jogos/caminho/index.html`)**
   - Jogo de tabuleiro cooperativo DUA (10 casas sem perdedores) com dado virtual e cartões de reflexão socioemocional.

---

## 👩‍🏫 2. Formação Docente & Sequências Didáticas (`/docentes/index.html`)

O aplicativo disponibiliza um módulo de desenvolvimento profissional estruturado em:

- **Formação Docente de 4 Horas:** Roteiro programático dividido em 3 temas centrais (DUA 3.0, Estações de Aprendizagem e Tutoria Digital).
- **Avaliação Formativa e Acompanhamento da Interlíngua:** Matrizes de acompanhamento sem exames punitivos, focando na percepção auditiva, autonomia comunicativa e redução do filtro afetivo.
- **4 Sequências Didáticas Práticas (Alinhadas à BNCC):**
  1. **Sequência 1 (1º ao 3º Ano - Alfabetização Fonológica & PLAc):** Pares mínimos, espelhos de mão e a Casa dos Artigos.
  2. **Sequência 2 (4º Ano - Matemática & Educação Financeira Intercultural):** Feira do Mercado, orçamento, troco e convivência intercultural.
  3. **Sequência 3 (4º Ano - Língua Portuguesa & Direitos Humanos):** "Histórias que atravessam fronteiras", fanzines bilíngues e narrativas de pertencimento.
  4. **Sequência 4 (5º Ano - Ciências & Geociências Interculturais):** O Ciclo da Água na Garrafa, glossário tátil e translinguagem.

---

## 🗂️ Estrutura do Repositório (v5.0)

```text
app-plac-anos-iniciais/
├── index.html            # Hub Principal PWA (Espaço Criança, Espaço Professor & Sequências)
├── styles.css            # Estilização DUA 3.0 (Responsiva, Acessível, Vibrante)
├── app.js                # Síntese de voz pt-BR e alternância de abas
├── sw.js                 # Service Worker (Cache offline da v5.0)
├── manifest.json         # PWA Manifest
├── README.md             # Documentação Pedagógica
├── LICENSE               # Licença MIT
├── docentes/             # 📚 Módulo de Formação Docente & Sequências Didáticas
│   └── index.html
└── jogos/                # 🎮 Central de Subjogos Interativos
    ├── sons/index.html
    ├── heterogenericos/index.html
    ├── contracoes/index.html
    ├── falsosamigos/index.html
    ├── mercado/index.html
    └── caminho/index.html
```

---

## 🚀 Como Publicar no GitHub Pages

1. Baixe o pacote `app-plac-anos-iniciais-github-repo-v5.zip`.
2. Extraia o arquivo zip no seu computador.
3. No seu repositório do GitHub (que deve estar configurado como **Público**):
   - Vá em **Add file > Upload files** e envie a pasta completa.
   - Confirme as alterações em **Commit changes**.
4. Em **Settings > Pages**, selecione o branch `main` e a pasta `/ (root)`. Clique em **Save**.
