# projeto_idosos

Projeto beneficente responsável pelo ensino de tecnologias diversas a pessoas da terceira idade.

Site da **Oficina IA e Segurança Digital**, projeto de extensão de autoria de **Marcia Pereira**, realizado por
estudantes de Engenharia da Computação do IFSP campus Guarulhos na União dos Aposentados, Pensionistas e Idosos de
Guarulhos (UAPIG).

## Tecnologias

- React 19 + TypeScript, com Vite
- Tailwind CSS v4
- Design system: Material Design 3 (tokens de cor, tipografia, forma, elevação e estados em `src/index.css`)

## Como rodar

```bash
npm install
npm run dev      # servidor de desenvolvimento em http://localhost:5173
npm run build    # checagem de tipos + build de produção em dist/
```

> No WSL com o projeto em `/mnt/c/...`, o Vite pode não perceber alterações nos arquivos feitas pelo Windows;
> reinicie o `npm run dev` ou mantenha o projeto dentro do sistema de arquivos do Linux.

## Deploy (cPanel)

O workflow [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml) roda a cada push na `main` (ou manualmente,
em **Actions → Build e deploy (cPanel) → Run workflow**): instala as dependências, gera o build e envia apenas a pasta
`dist/` para o servidor por FTP. Em pull requests ele só valida o build, sem publicar.

Configure em **Settings → Secrets and variables → Actions**:

| Tipo | Nome | Exemplo |
| --- | --- | --- |
| Secret | `FTP_SERVER` | `ftp.ifhost.gru.br` (só o endereço, sem pasta) |
| Secret | `FTP_USERNAME` | usuário de FTP do cPanel |
| Secret | `FTP_PASSWORD` | senha desse usuário |
| Variable (opcional) | `FTP_SERVER_DIR` | pasta de destino, relativa ao início da conta de FTP; padrão `public_html/info042026/projeto_idosos/` (precisa terminar com `/`) |
| Variable (opcional) | `FTP_PROTOCOL` | `ftps` (padrão) ou `ftp` se o servidor não aceitar TLS |
| Variable (opcional) | `FTP_PORT` | padrão `21` |

Se a conta de FTP criada no cPanel já começa dentro do `public_html` (ou da pasta do domínio), use `FTP_SERVER_DIR`
= `./`. O envio é incremental: só arquivos alterados são enviados, e só são apagados arquivos que o próprio deploy
publicou antes (o estado fica em `.ftp-deploy-sync-state.json` no servidor).

O build usa caminhos relativos (`base: './'` no Vite), então o site funciona tanto na raiz do domínio quanto numa
subpasta. Arquivos de `public/` devem ser referenciados com `asset('images/...')` (em `src/data/content.ts`), nunca
com caminho absoluto `/images/...`.

## Estrutura

```
index.html        página principal da Oficina IA e Segurança Digital
demandante.html   página dedicada à demandante (Prof.ª Marcia Pereira),
                  ao projeto Introdução às Tecnologias para Idosos (2018 – atual)
                  e ao vídeo de depoimento
src/
  components/     componentes reutilizáveis no padrão Material 3
                  (Button, IconButton, Card, Chip/Tag, Carousel, Dialog,
                   LinearProgress, Section, TopAppBar com navigation drawer)
  hooks/          usePreferences: tamanho da letra e tema claro/escuro
  sections/       seções da página principal e da página da demandante
  data/           todo o conteúdo do site (content.ts), vindo das apostilas,
                  slides, banco de questões do quiz e informações da demandante
public/
  images/         fotos da oficina e cartaz
  materiais/      apostilas e quiz para download
```

## Acessibilidade

Pensado para o público da terceira idade: letra base maior, controle de tamanho de letra (até 150%), tema escuro,
alvos de toque de 48px, carrossel que nunca avança sozinho, navegação por teclado, link "pular para o conteúdo" e
guia de emergência para impressão.
