# Supermercado A

Mercado digital que organiza as ofertas do catálogo original por corredor e permite simular compras.

## O que mudou

- Catálogo pesquisável com 61 ofertas reaproveitadas do projeto anterior.
- Filtro por corredor e carrinho demonstrativo com ajuste de quantidades e subtotal em reais.
- Paleta clara em verde e grade responsiva.

## Como visualizar

- Página do projeto, quando o GitHub Pages estiver ativo: [Supermercado A](https://httpsdebs.github.io/supermercadoA/).
- Para publicar por branch, abra **Settings → Pages**, selecione **Deploy from a branch** e escolha `main` com a pasta `/(root)`. Se já houver um workflow de Pages configurado, mantenha a origem em **GitHub Actions**.
- Para testar localmente, execute `python3 -m http.server 8000` na raiz e visite [localhost:8000](http://localhost:8000).

## Versão original

[Abrir a versão original](./Projeto/index.html).

## Interações do encarte

Cada oferta tem uma ficha no verso. Use **Detalhes** ou **Voltar** para girá-la. A ficha mostra os dados disponíveis no encarte e identifica as informações de origem e nutrição ausentes. Ao adicionar uma oferta, uma miniatura voa em arco até o carrinho e o contador reage com uma oscilação breve. Com movimento reduzido, o verso e o subtotal são atualizados imediatamente.

## Encarte tátil e checkout

A inclinação especular reage ao mouse e o verso abre pelo botão **Detalhes**, inclusive no toque. A miniatura faz um voo parabólico com rastro de partículas e impulso amortecido no contador. A estimativa de receitas arredonda para as unidades anunciadas no encarte, inclusive a embalagem de arroz. O checkout gera um cupom de demonstração sem venda ou valor fiscal. Origem, frescor, selos e nutrição aparecem como indisponíveis quando o acervo não fornece esses dados. Imagens indisponíveis têm fallback procedural. O som, desligado por padrão, pode ser ligado no cabeçalho.
