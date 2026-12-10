# PADRAO_AGTECH

Padrões visuais, técnicos e comerciais identificados no portfólio da **AG Tech** (sites e tecnologia em Oriximiná-PA).
Este documento serve de referência para criações automatizadas de sites em diferentes segmentos (barbearias, clínicas, salões de beleza, restaurantes, escritórios, etc.).

---

## 1. Identidade visual (padrão AG Tech)

### Paleta de cores (exemplo de referência - site institucional AG Tech)
| Variável | Valor | Uso |
|---|---|---|
| --bg | #070b16 | Fundo principal da página |
| --bg2 | #0b1222 | Fundo de seções alternadas |
| --card | #0f1830 | Fundo de cards e caixas |
| --line | #1d2a4a | Bordas e divisórias sutis |
| --text | #e8eefc | Texto primário |
| --muted | #9aa8c7 | Texto secundário / descritivo |
| --blue | #2f7bff | Ação primária / destaques |
| --cyan | #22d3ee | Ícones, badges, destaques suaves |
| --green | #25d366 | WhatsApp (flutuante e botões de contato) |
| --radius | 18px / 999px | Bordas arredondadas e botões pílula |

> **Nota:** cada segmento adota sua própria identidade de cores (ex.: barbearia usa preto/dourado/branco), mas mantém a mesma lógica de contraste, fundo escuro, cor de ação e verde do WhatsApp.

### Tipografia
- Títulos: fonte de impacto, exibição (ex.: Bebas Neue, Playfair Display)
- Corpo: fonte sem serifa de alta legibilidade (ex.: DM Sans, Inter, Montserrat)
- Pesos usados: 400, 500, 600, 700, 800
- Espaçamento de letra em títulos: levemente reduzido (letter-spacing: -.02em)

### Componentes visuais recorrentes
- Botões pílula (border-radius: 999px), com transição transform: translateY(-2px) no hover
- Cards com borda sutil (1px solid var(--line)), fundo var(--card), hover com border-color destacada e translateY(-4px)
- Header sticky com backdrop-filter: blur() e borda inferior sutil
- Ícones SVG inline (cor currentColor), tamanho 20px-22px
- Gradientes sutis como elementos decorativos de fundo (radiais/elípticos, baixa opacidade)
- Animação pulse no badge do WhatsApp flutuante

---

## 2. Estrutura de seções (ordem recomendada)

Todas as páginas seguem esta sequência comercial:

1. Sinalização de demonstração (banner topo): "Site de demonstração feito pela AG Tech · negócio fictício."
2. Header: logo à esquerda, menu de navegação ao centro, botão de ação (WhatsApp/agendar) à direita; menu mobile (hambúrguer) em telas pequenas
3. Hero: kicker, título grande (fonte de exibição), texto de apoio, CTAs (primário dourado/verde + secundário linha), estatísticas (ex.: avaliação Google, volume de atendimentos, equipe)
4. Serviços: grid de cards com título, descrição e preço à direita (padrão "Tabela de preços")
5. Agendamento: seção dedicada com CTA direto ao WhatsApp (pode incluir agenda ilustrativa)
6. Diferenciais: grid de 3 itens com ícone, título e descrição curta
7. Avaliações: cards com estrelas, depoimento e nome do cliente (nota: ilustrativas; no site real entram as avaliações do Google)
8. Visite: horário de funcionamento + localização/mapa (placeholder do Google Maps)
9. CTA final: texto direto + botão primário de agendamento/contato
10. Rodapé: disclaimer de negócio fictício + assinatura "criado por AG Tech" com link para o site oficial da AG Tech
11. WhatsApp flutuante: botão fixo no canto inferior direito, verde (#25d366), com animação pulse

---

## 3. Requisitos técnicos

- HTML5 semântico, CSS3 puro e JavaScript puro (sem frameworks)
- Fontes via Google Fonts com preconnect
- viewport responsivo e theme-color na meta tag
- Tags Open Graph (og:title, og:description, og:type, og:image) para SEO e redes sociais
- scroll-behavior: smooth para navegação interna por âncoras
- Menu mobile funcionando com toggle e fechamento automático ao clicar em link
- WhatsApp flutuante e botões de contato abrem em _blank_ com rel="noopener"
- Preferência por prefers-reduced-motion: reduce (desativa animações quando solicitado pelo usuário)
- Carregamento rápido: imagens otimizadas ou SVGs embutidos, CSS/JS mínimos

---

## 4. Requisitos de acessibilidade

- lang="pt-BR" no <html>
- alt descritivo em imagens e aria-label em ícones/botões sem texto
- Contraste adequado entre texto e fundo
- Foco visível em elementos interativos
- Títulos hierárquicos (h1 único na página, h2 para seções)

---

## 5. Diretrizes comerciais (regras de negócio da AG Tech)

- Não exibir preços de desenvolvimento do site. Preços mostrados são apenas os dos serviços do negócio cliente (ex.: tabela de preços da barbearia).
- Não exponha senhas, tokens ou chaves de API no código-fonte.
- Não utilize serviços pagos. Hospedagem gratuita via GitHub Pages.
- Disclaimer obrigatório: os exemplos são negócios fictícios; dados, preços, avaliações e imagens são ilustrativos.
- Assinatura no rodapé: "Site de demonstração criado por AG Tech" com link para o site oficial da AG Tech.
- WhatsApp sempre identificado como demonstrativo quando for número de exemplo.
- Calendários/agendas são ilustrativos: não verificam disponibilidade nem registram reservas; agendamentos reais são feitos pelo WhatsApp.
- Não modifique projetos existentes da AG Tech. Cada novo segmento recebe seu próprio repositório.

---

## 6. Segmentos suportados e modelos de referência

| Segmento | Modelo de referência AG Tech | Foco principal |
|---|---|---|
| Barbearia | demos/barbearia/ (Barbearia Brasa) | Tabela de preços + agendamento no WhatsApp |
| Clínica / Odontologia | demos/clinica/ (Sorriso Pleno) | Tratamentos, equipe e agendamento |
| Restaurante / Lanchonete | demos/restaurante/ (Sabor da Terra) | Cardápio digital + pedido no WhatsApp |
| Salão de beleza / Estética | Solicitação de horário pelo WhatsApp | Lista de serviços + pedido de horário |
| Escritórios / Serviços locais | Landing Page | Apresentação, serviços, horários, contato |

---

## 7. Checklist de entrega

- [ ] Pasta isolada criada para o segmento
- [ ] Index.html, style.css e script.js desenvolvidos (sem frameworks)
- [ ] Ponto de restauração (tag/branch) criado no Git antes das alterações
- [ ] Site testado localmente (desktop e mobile)
- [ ] Commit e push para o repositório da AG Tech
- [ ] GitHub Pages configurado (branch main, raiz /)
- [ ] Site publicado acessível (verificar HTTP 200)
- [ ] Link do repositório e do site publicado entregues
- [ ] PADRAO_AGTECH.md criado e versionado

---

*Documento de referência interna da AG Tech. Atualizado sempre que o portfólio de exemplos passar por revisão visual.*
