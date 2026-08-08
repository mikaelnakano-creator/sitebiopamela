# Pamela Santos | Estética Avançada

Mini site profissional mobile-first para uso como link da bio do Instagram de Pamela Santos.

O projeto foi criado com Next.js App Router, TypeScript, Tailwind CSS, Framer Motion, Lucide Icons e otimização para publicação na Vercel.

## Como executar localmente

1. Instale as dependências:

```bash
npm install
```

2. Crie o arquivo `.env.local` a partir de `.env.example`.

3. Rode o projeto:

```bash
npm run dev
```

4. Acesse `http://localhost:3000`.

Se estiver rodando dentro de um espelho local do Codex e o modo de desenvolvimento for bloqueado por arquivos de contexto somente leitura, use a prévia de produção:

```bash
npm run build
npm run start -- --hostname 127.0.0.1 --port 3000
```

## Como configurar o WhatsApp

No arquivo `.env.local`, preencha:

```bash
NEXT_PUBLIC_WHATSAPP_NUMBER=5562999999999
```

Use apenas números, com código do país e DDD. O site continua funcionando se o número estiver vazio, mas os links não terão um destinatário fixo.

As mensagens são geradas em `lib/config.ts` e nos componentes que chamam `createWhatsAppLink`.

## Como publicar na Vercel

1. Envie o projeto para um repositório no GitHub.
2. Na Vercel, crie um novo projeto a partir desse repositório.
3. Configure as variáveis de ambiente:

```bash
NEXT_PUBLIC_WHATSAPP_NUMBER=
NEXT_PUBLIC_INSTAGRAM_URL=
NEXT_PUBLIC_SITE_URL=https://seu-dominio-ou-projeto.vercel.app
```

4. Publique usando as configurações padrão da Vercel para Next.js.

## Como trocar imagens

Coloque as fotografias originais, sem edição, em `public/images`.

Nomes esperados:

- `pamela-hero.jpg`
- `pamela-produtos.jpg`
- `pamela-microagulhamento.jpg`
- `pamela-seringas.jpg`
- `pamela-editorial.jpg`

Coloque o logotipo original em `public/logo/pamela-santos.png`.

Se quiser usar outros nomes, edite `lib/assets.ts`. Mantenha as fotografias originais preservadas; o site usa apenas enquadramento, proporção e `object-position` via CSS.

## Como alterar preços e procedimentos

Todos os procedimentos e pacotes ficam em:

```bash
data/procedimentos.ts
```

Altere preços, descrições, badges e itens inclusos nesse arquivo. Não é necessário editar os componentes visuais para atualizar o catálogo.

## Como alterar textos e links

Configurações gerais ficam em:

```bash
lib/config.ts
```

Use esse arquivo para ajustar nome, curso externo, Instagram e outras informações fixas.

Textos estruturais da home ficam principalmente em:

- `components/Hero.tsx`
- `components/MainLinks.tsx`
- `components/EditorialSection.tsx`

Textos do catálogo ficam em:

- `components/CatalogHeader.tsx`
- `components/FinalCatalogCta.tsx`
- `data/procedimentos.ts`

## Validação recomendada antes de publicar

```bash
npm run lint
npm run typecheck
npm run build
```
