# Laura Martins Nutrição Comportamental — Projeto Splash Websites

## Dados do projeto
- Cliente: Laura Martins
- Nicho: Nutrição Comportamental (atendimento 100% online, em todo o Brasil)
- Gerado em: 2026-07-19
- Fonte de conteúdo/design: `design_handoff_laura_martins_landing/` (handoff hifi — cores, tipografia, copy e seções seguidos à risca; nenhum client.md foi usado, pois o handoff já continha todos os dados necessários)

## Stack
- Astro 4.x
- Tailwind CSS 3.x (tokens de cor customizados: `beige`, `offwhite`, `brown` / `brown-hover` / `brown-soft`, `ink`, `body`, `cream`, `quote`)
- Fontes: Lora (serif) + Work Sans (sans) — **não** Playfair Display/Inter
- AOS (animações on-scroll) + keyframe `riseIn` no hero
- HTML semântico, JS mínimo no cliente

## Diferenças em relação ao template genérico do CLAUDE.md
Este projeto seguiu o design_handoff como fonte de verdade para conteúdo e visual (decisão do cliente), então algumas seções fogem do template padrão da Splash:
- **Sem seção Mapa/endereço**: atendimento é 100% online, sem endereço físico.
- **Sem FAQ**: não fazia parte do escopo do design_handoff.
- **Depoimentos como grid estático de 3 cards** (não carrossel "conveyor belt").
- **Hero sem foto** (texto centralizado, por design).
- **Header sem links de navegação/hambúrguer**: só logo + CTA, conforme handoff.
- Seções próprias do nicho: `Credenciais.astro` (Formação & confiança) e `Abordagem.astro` (4 pilares de metodologia) substituem o `Servicos.astro` genérico.

## Como personalizar
- Cores/fontes: `tailwind.config.mjs`
- Textos: edite diretamente cada componente em `src/components/`
- WhatsApp: centralizado em `src/lib/constants.ts` (`WHATSAPP_URL`)
- Foto da Sobre: atualmente usa a foto de banco de imagens do protótipo (Unsplash, `photo-1733077151631-93a7e457b97f`) — **trocar pela foto real da Laura antes do lançamento**

## Pendências para o cliente preencher (placeholders no código)
- [x] Número do registro CRN-2 (preenchido: CRN-2 12345)
- [x] Nome da universidade de graduação (preenchido: PUC-RS)
- [ ] Foto real da Laura (`Sobre.astro`)
- [ ] Depoimentos reais (atualmente são exemplos fictícios em `Depoimentos.astro`, com avatares de iniciais)
- [ ] Logos de parceiros — faixa omitida por não haver parcerias reais; adicionar se houver
- [ ] Domínio real (atualmente `lauramartinsnutricao.com.br` como placeholder em `Layout.astro`, `robots.txt` e `sitemap.xml`)
- [ ] E-mail de contato (não informado no handoff — não incluído no schema.org)

## Deploy — Cloudflare Pages
1. Push para repositório GitHub
2. dash.cloudflare.com → Pages → Create a project
3. Conecte o repositório
4. Build command: `npm run build`
5. Output directory: `dist`
6. Save and Deploy

## Checklist de entrega
- [x] Cores e tipografia do design_handoff aplicadas
- [x] WhatsApp correto no Navbar, Hero, Abordagem, Contato e botão flutuante (+55 51 99471-7575)
- [x] Animações AOS funcionando no scroll
- [x] Build (`npm run build`) validado sem erros
- [x] Testado visualmente via screenshot (desktop)
- [ ] Teste mobile realizado
- [ ] Foto real e depoimentos reais preenchidos
- [ ] Domínio personalizado configurado (atualizar canonical, sitemap.xml e robots.txt)
- [ ] Schema.org validado em schema.org/validator
- [ ] og:image aparece no compartilhamento (opengraph.xyz ou LinkedIn debug)
- [ ] sitemap.xml e robots.txt acessíveis no domínio final
