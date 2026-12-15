# Painel de APIs Abertas — controle e consulta

Site estático em **HTML, CSS e JavaScript puros** (sem build, sem dependências)
que lista APIs abertas com **nome, descrição do que faz**, categoria, autenticação,
custo, endpoint principal, tags, link oficial/documentação e exemplo copiável (`curl`).

## Como rodar

```powershell
cd painel-apis
python -m http.server 8000
```

Depois abra **http://localhost:8000** no navegador.
(Sem Python, qualquer servidor estático serve — ex.: `npx serve .` — mas o comando acima é o oficial deste projeto.)

Também funciona abrindo `index.html` direto pelo arquivo, exceto o teste ao vivo de CEP,
que faz chamadas de rede para a BrasilAPI.

## O que tem

- **Busca** por nome, descrição, endpoint e tags (insensível a acentos; tecla `/` foca a busca)
- **Filtros** por categoria (Catálogos, Dados BR, Frete & Logística, Rastreio), “sem chave para começar” e favoritas
- **Favoritas** com estrela, salvas no `localStorage` do navegador
- **Detalhes** em modal (dialog nativo, fecha com `Esc`) com notas de limite/autenticação e exemplo
- **Copiar exemplo** em cada card, com aviso via toast
- **Teste ao vivo de CEP** no card da BrasilAPI e de `/api/random.json` no detalhe da Public API Lists
- Acessível: foco visível, `aria-live` no contador, `prefers-reduced-motion` respeitado, responsivo

## APIs listadas (fontes oficiais, dez/2026)

| API | Categoria | Acesso |
|---|---|---|
| public-apis (GitHub) | Catálogos & listas | Sem chave · grátis |
| Public API Lists | Catálogos & listas | Sem chave · grátis (JSON) |
| BrasilAPI | Dados BR | Sem chave · grátis (beta) |
| ReceitaWS | Dados BR | Sem chave · 3/min grátis |
| CNPJAPI | Dados BR | Chave Bearer · plano gratuito/pago |
| Melhor Envio | Frete & logística | Conta integrada · plataforma gratuita |
| SuperFrete | Frete & logística | Token · grátis sem mensalidade |
| Correios Developers (CWS) | Frete & logística (+ Rastreio) | Login Meu Correios / contrato |
| Site Rastreio (Wonca) | Rastreio | Apikey no servidor · 1.000 grátis* |

\*conforme a página oficial atual do Site Rastreio (48h após cadastro).

## Segurança

Nenhuma chave real fica neste projeto: os exemplos usam `SUA_CHAVE` /
`$SUPERFRETE_TOKEN`. Em uso real, chaves de CNPJAPI, SuperFrete e Site Rastreio
devem ficar **no backend**, nunca no JavaScript servido ao navegador.

## Arquivos

- `index.html` — estrutura e textos
- `styles.css` — visual “etiqueta de despacho/painel de controle”
- `script.js` — base de dados das APIs (`APIS`) e toda a interação
