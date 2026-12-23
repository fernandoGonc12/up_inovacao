# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Pequenas e médias empresas (PMEs) — em especial sócios, diretores e gestores operacionais — que buscam escalar ou melhorar processos internos por meio de desenvolvimento de software sob medida. São operações que hoje enfrentam gargalos com planilhas paralelas, retrabalho manual ou sistemas desconectados entre vendas, estoque e financeiro.

Fora do público prioritário: demanda voltada a assistência técnica / suporte de TI remoto.

## Product Purpose

Site institucional e de captação qualificada da **UP Inovação Tecnológica** (`www.upinovacaotec.com.br`). O site explica o portfólio, o processo de trabalho e as garantias contratuais da UP para levar decisores de PMEs a agendar um **diagnóstico gratuito de 60 minutos** (sem pitch comercial, focado em mapear gargalos e avaliar se tecnologia sob medida faz sentido).

## Positioning

- **Três frentes, uma só UP:** UP Software (empresas, ONGs e institutos: ERP, sistemas web, integrações, projetos sociais, consultoria), UP Agro (consultorias pecuárias e produtores: Fehu e sistemas para o campo) e UP IA (assistentes no WhatsApp, automações e modelos treinados). Mesmo processo e mesmas garantias em todas; a cor só identifica a frente (ver `DESIGN.md`, Frentes da UP).
- **Dois caminhos para o processo real:** a UP tem plataformas próprias já prontas, multiempresa (cada cliente com seus dados separados) — ex.: Fehu, gestão e rastreabilidade pecuária com brincos SISBOV (repo `conmais`; nome oficial, página `fehu.html`) — e também desenvolve do zero quando nada pronto atende. O diagnóstico indica o caminho mais simples que resolve. Em vez de forçar a empresa a se adaptar a um ERP genérico ou SaaS com mensalidade eterna.
- **100% de propriedade do cliente (projetos sob medida):** código-fonte completo e documentado entregue ao final do projeto, sem taxa de licença recorrente e sem lock-in de fornecedor.
- **Previsibilidade contratual e entregas visíveis:** escopo e preço fechados antes da primeira linha de código, desenvolvimento em sprints quinzenais com demonstrações reais, prazo definido no escopo (o site não publica estimativas de semanas) e pagamentos atrelados às entregas.
- **Raízes em Campo Grande/MS com atuação nacional:** atendimento remoto em todo o Brasil combinado à opção de reuniões e homologações presenciais no Mato Grosso do Sul nos momentos críticos.

## Operating Context

- **Jornada comercial:** diagnóstico gratuito de 60 min → escopo detalhado aprovado antes do código → sprints de 2 semanas com demonstrações → homologação no ambiente de produção → 30 dias de suporte pós-entrega inclusos (planos de SLA e evolução contratados separadamente depois).
- **Canais ativos de contato:** WhatsApp (`+55 (67) 99264-1136`) e e-mail (`contato@upinovacaotec.com.br`).
- **Idioma e mercado:** Português do Brasil (`pt-br`), empresas brasileiras com destaque regional em Campo Grande/MS e Centro-Oeste.

## Capabilities and Constraints

- **Ofertas principais:** ERP sob medida (`erp-sob-medida.html`) e Desenvolvimento de Software — sistemas web internos, APIs, integrações e automações (`desenvolvimento-software.html`).
- **Produto pronto:** Fehu (`fehu.html`) — plataforma multiempresa para consultorias pecuárias. Hoje só online; sem preço publicado.
- **Ofertas complementares:** IA Personalizada (`ia-personalizada.html`) e Consultoria em TI (`consultoria-ti.html`).
- **Implementação atual:** site estático em HTML, CSS e JavaScript vanilla publicado no GitHub Pages (`CNAME`: `www.upinovacaotec.com.br`). Cabeçalho e rodapé são injetados via `fetch` em `scripts/components.js` a partir de `partials/header.html` e `partials/footer.html` (requer servidor HTTP local para visualização completa).
- **Conformidade e medição:** páginas legais de Política de Privacidade (LGPD — Lei nº 13.709/2018) em `privacidade.html` e Termos de Uso em `termos.html`. Estrutura de GA4 pronta em `scripts/components.js` com `GA_ID` vazio (desativado).
- **Decisões em aberto (não assumir nem inventar):**
  - **Formulário de diagnóstico:** comentado temporariamente em `index.html` e `contato.html` (roteamento atual direto para WhatsApp e e-mail) — não decidido se será reativado ou mantido estático/WhatsApp-first.
  - **Seção de conteúdo (`/conteudo/`):** página de aviso "Em breve" com 4 temas planejados, sem artigos publicados nem prazo definido.

## Brand Commitments

- **Empresa:** UP Inovação Tecnológica — CNPJ `56.899.284/0001-54`, sede em Campo Grande/MS.
- **Liderança técnica:** Fernando Gonçalves (Fundador & Consultor Técnico), com mais de 5 anos de experiência prática em desenvolvimento de sistemas, consultoria de TI e automação de processos.
- **Voz:** direta, honesta e prática; evita jargão genérico e promessas vagas de "transformação digital", priorizando resultado verificável e transparência.
- **Ativos oficiais no repositório:** `brand/logo.png`, `images/up-logo.png`, `images/up-logo2.png`; versões por frente em `images/up-logo-software.png`, `images/up-logo-agro.png` e `images/up-logo-ia.png`.

## Evidence on Hand

- **Empresas parceiras reais (`images/empresas-parceiras/`):**
  - Espaço Saúde (`images/empresas-parceiras/EspaçoSaúde.png`)
  - IDEPS (`images/empresas-parceiras/IDEPS.png`)
  - Karina Maia (`images/empresas-parceiras/KarinaMaia.png`)
  - PROCONT (`images/empresas-parceiras/PROCONT.png`)
- **Equipe:** foto real (`images/fernando.webp`) e biografia do fundador em `sobre.html`.
- **Ausências que trabalhos futuros NÃO devem fabricar:** não há estudos de caso verificados, depoimentos de clientes nem métricas auditadas de ROI disponíveis no repositório (a seção `#cases` em `index.html` está comentada com placeholders aguardando casos reais). Nunca inventar clientes, depoimentos, números de economia ou certificações.

## Product Principles

- **Diagnóstico antes do código:** toda proposta nasce da compreensão real do processo; dizer com honestidade onde a tecnologia gera retorno — e onde não gera.
- **Autonomia e propriedade do cliente:** código entregue sem lock-in nem licença perpétua é o diferencial central de confiança.
- **Previsibilidade verificável:** escopo fechado, sprints quinzenais visíveis e pagamentos por entrega eliminam o medo de projetos intermináveis.
- **Apenas evidência real:** apresentar somente parceiros, capacidades e resultados comprovados; lacunas de prova permanecem vazias até existirem dados reais.
