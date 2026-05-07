# 🌍 Portal Direitos Humanos

App interativo sobre a Declaração Universal dos Direitos Humanos (DUDH).

## Stack
- **Frontend**: HTML5, CSS3, JavaScript (Vanilla ES6+)
- **Backend**: PHP 8.1+
- **Banco de dados**: MariaDB / MySQL

## Funcionalidades

| Módulo | Descrição |
|---|---|
| 📜 30 Artigos da DUDH | Cards interativos com busca, filtros por categoria e modal detalhado |
| 📰 Notícias | Sistema de notícias com destaque, categorias e leitura completa em modal |
| 💬 Comentários | Fórum global com like, envio via API REST |
| ✊ Petição | Formulário de assinatura com contador animado |
| 🧠 Quiz | 5 perguntas interativas com feedback instantâneo |
| 🗺 Mapa Global | Índice de liberdades por país (dados ilustrativos) |
| 📅 Linha do Tempo | Marcos históricos dos direitos humanos |

## Estrutura de Arquivos

```
human-rights-app/
├── index.html              ← Página principal (SPA)
├── .htaccess               ← Segurança e cache Apache
├── database.sql            ← Schema + dados iniciais
├── includes/
│   └── config.php          ← Configuração + conexão PDO
├── api/
│   ├── artigos.php         ← GET artigos e categorias
│   ├── noticias.php        ← GET notícias
│   ├── comentarios.php     ← GET/POST comentários + like
│   └── peticao.php         ← POST assinatura + contador
└── assets/
    ├── css/
    │   └── style.css       ← Design system completo
    └── js/
        └── app.js          ← Lógica frontend
```

## Instalação

### 1. Banco de dados
```bash
mysql -u root -p < database.sql
```

### 2. Variáveis de ambiente
Crie um arquivo `.env` ou configure as variáveis no servidor:
```
DB_HOST=localhost
DB_PORT=3306
DB_NAME=direitos_humanos
DB_USER=seu_usuario
DB_PASS=sua_senha
APP_ENV=production
CORS_ORIGIN=https://seudominio.com
```

### 3. Servidor PHP
```bash
# Desenvolvimento local
php -S localhost:8080

# Produção: Apache com mod_php ou Nginx + PHP-FPM
```

### 4. Requisitos
- PHP 8.1+ com extensão PDO e PDO_MySQL
- MariaDB 10.5+ ou MySQL 8.0+
- Apache com mod_rewrite (para .htaccess) — opcional

## APIs disponíveis

### Artigos
```
GET api/artigos.php?action=list
GET api/artigos.php?action=list&categoria=Liberdade
GET api/artigos.php?action=list&busca=vida
GET api/artigos.php?action=get&id=3
GET api/artigos.php?action=categorias
```

### Notícias
```
GET api/noticias.php?action=list
GET api/noticias.php?action=list&destaque=1
GET api/noticias.php?action=get&id=1
GET api/noticias.php?action=categorias
```

### Comentários
```
GET  api/comentarios.php?action=list
POST api/comentarios.php?action=criar   { nome, texto, pais?, email?, artigo_id?, noticia_id? }
POST api/comentarios.php?action=like    { id }
```

### Petição
```
GET  api/peticao.php?action=total
POST api/peticao.php?action=assinar  { nome, email, pais?, mensagem? }
```

## Design

- **Fontes**: Playfair Display (títulos) + DM Sans (corpo) + DM Mono (código)
- **Paleta**: Azul ONU (#1a56a0) + Dourado (#c8a84b) + Fundo escuro (#0a1628)
- **Tema**: Editorial global — dignidade universal
- **Acessibilidade**: roles ARIA, focus-visible, skip links, sr-only, contraste AA
- **Responsivo**: mobile-first, breakpoints em 600px e 900px

## Segurança implementada

- PDO com prepared statements (sem SQL injection)
- Sanitização de inputs com `htmlspecialchars`
- Validação server-side de todos os campos obrigatórios
- Headers de segurança via .htaccess
- Proteção contra acesso direto à pasta `includes/`
- Rate limiting por e-mail na petição (um por e-mail)
- `APP_ENV` para ocultar erros em produção

---

*"Todos os seres humanos nascem livres e iguais em dignidade e em direitos."*
— Artigo 1º, DUDH (1948)
