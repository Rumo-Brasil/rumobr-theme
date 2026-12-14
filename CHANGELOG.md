# Changelog

Todas as mudanças notáveis neste projeto serão documentadas neste arquivo.

O formato é baseado em [Keep a Changelog](https://keepachangelog.com/pt-BR/1.0.0/),
e este projeto adere ao [Versionamento Semântico](https://semver.org/lang/pt-BR/).

## [2.0.0] - 14/12/2026

### Added
- Suporte para Laravel 13.0
- Padrão visual Direção C+ (tokens de marca, superfícies, status, dicionário `cor-*`, escala `gray-*`, tema escuro e fonte Geist), alinhado ao projeto reformatributaria
- Novos componentes `ui`: command, native-select, popover, radio-group, select, switch, table (com `TableEmpty`), tabs, textarea, inputs formatados (moeda, percentual, decimal, data, competência, dígitos) e itens extras de dropdown-menu e toggle-group
- Novas páginas de referência `padrao/Selecoes.vue` e `padrao/Tabelas.vue`
- Publicação de `src/Utils` em `resources/js/Utils` (tag `rumobr-theme-utils`)

### Changed
- Todos os componentes `ui` e os componentes de topo genéricos sincronizados com a versão atual do reformatributaria
- `AppSidebar` agora recebe `items`, `footerItems` e `homeHref` e o slot `logo`
- `NavMain` com suporte a submenus (`children`)
- `app.css` substituído pelo novo padrão; páginas `padrao/*` atualizadas
- Requisitos: Vue 3.5.47, Inertia 3 (`@inertiajs/vue3` 3.11), Tailwind 4.3

### Removed
- Token `terciary` e fonte Instrument Sans (substituídos pelo novo padrão)

## [1.1.0] - 20/02/2026

### Added
- Suporte para Laravel 12.0

### Changed
- Atualizado constraint do Laravel Framework para incluir ^12.0 no composer.json
- Comando `rumobr-theme:publish --force` agora funciona corretamente para sobrescrever arquivos existentes (incluindo app.css)

### Fixed
- Corrigido comportamento da flag `--force` no comando de publicação para passar corretamente a opção aos comandos `vendor:publish`

## [1.0.0] - 19/02/2026

### Added
- Lançamento inicial do pacote `nunes/rumobr-theme`
- Service Provider para integração com Laravel
- Comando Artisan `theme-rumo:publish` para publicar componentes Vue
- Sistema de publicação de assets (componentes, páginas e CSS)

#### Componentes UI Base
- Alert (Alert, AlertDescription, AlertTitle)
- Avatar (Avatar, AvatarFallback, AvatarImage)
- Badge
- Breadcrumb (completo com BreadcrumbItem, BreadcrumbLink, BreadcrumbPage, etc.)
- Button
- Card (Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle)
- Checkbox
- Collapsible
- Dialog (completo com DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger)
- Dropdown Menu (completo com múltiplos subcomponentes)
- Input
- Input OTP
- Label
- Navigation Menu (completo com NavigationMenuItem, NavigationMenuList, etc.)
- Separator
- Sheet (completo com SheetContent, SheetHeader, SheetTitle, SheetTrigger, etc.)
- Sidebar (sistema completo de sidebar com 24+ componentes)
- Skeleton
- Spinner
- Toggle Group
- Tooltip (completo com TooltipContent, TooltipProvider, TooltipTrigger)

#### Componentes de Layout
- AppShell
- AppHeader
- AppSidebar
- AppSidebarHeader
- AppContent
- AppLogo
- AppLogoIcon
- Breadcrumbs
- Heading

#### Componentes de Navegação
- NavMain
- NavFooter
- NavUser
- UserMenuContent
- UserInfo

#### Componentes Funcionais
- Modal
- AlertError
- AlertGeral
- InputError
- TextLink
- DeleteUser
- TwoFactorSetupModal
- TwoFactorRecoveryCodes
- AppearanceTabs
- PlaceholderPattern

#### Páginas de Exemplo
- AlertasToast
- Botoes
- Cores
- Inputs
- Modal

#### Assets
- CSS base (`app.css`)
- Sistema de publicação de assets via Service Provider
- Suporte para múltiplos grupos de publicação (components, pages, css)

### Changed
- Nada

### Deprecated
- Nada

### Removed
- Nada

### Fixed
- Nada

### Security
- Nada
