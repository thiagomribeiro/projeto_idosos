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

## Estrutura

```
src/
  components/   componentes reutilizáveis no padrão Material 3
                (Button, IconButton, Card, Chip/Tag, Carousel, Dialog,
                 LinearProgress, Section, TopAppBar com navigation drawer)
  hooks/        usePreferences: tamanho da letra e tema claro/escuro
  sections/     seções da página (Hero, Sobre, Galeria, Pilares, Golpes,
                Escudos, IA, Quiz, Guia de emergência, Materiais, Rodapé)
  data/         todo o conteúdo do site (content.ts), vindo das apostilas,
                slides e do banco de questões do quiz
public/
  images/       fotos da oficina e cartaz
  materiais/    apostilas e quiz para download
```

## Acessibilidade

Pensado para o público da terceira idade: letra base maior, controle de tamanho de letra (até 150%), tema escuro,
alvos de toque de 48px, carrossel que nunca avança sozinho, navegação por teclado, link "pular para o conteúdo" e
guia de emergência para impressão.
