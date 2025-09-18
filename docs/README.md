# To-Do List WebApp

Um aplicativo web completo para gerenciamento de tarefas, desenvolvido com tecnologias modernas e design minimalista.

## 📋 Sobre o Projeto

Este é um WebApp de Lista de Tarefas (To-Do List) que permite aos usuários criar, editar, marcar como concluídas e excluir tarefas de forma intuitiva e eficiente. O projeto foi desenvolvido com foco na simplicidade, usabilidade e preparação para escalabilidade futura.

### ✨ Características Principais

- **Interface Minimalista**: Design limpo e profissional com cores neutras
- **Totalmente Responsivo**: Funciona perfeitamente em desktop, tablet e mobile
- **Persistência Local**: Dados salvos no localStorage do navegador
- **Backend Preparado**: Estrutura completa para futura integração com banco de dados
- **Experiência Rica**: Animações suaves, notificações toast e feedback visual

## 🚀 Tecnologias Utilizadas

### Frontend
- **HTML5**: Estrutura semântica e acessível
- **CSS3**: Estilos modernos com variáveis CSS, flexbox e grid
- **JavaScript (ES6+)**: Lógica do frontend com classes e módulos
- **Google Fonts**: Tipografia Inter para melhor legibilidade

### Backend
- **Node.js**: Runtime JavaScript para servidor
- **Express.js**: Framework web minimalista e flexível
- **CORS**: Configurado para comunicação frontend-backend

### Ferramentas de Desenvolvimento
- **npm**: Gerenciador de pacotes
- **Git**: Controle de versão (recomendado)

## 📁 Estrutura do Projeto

```
todo-webapp/
├── docs/                   # Documentação
│   └── README.md          # Este arquivo
├── public/                # Arquivos estáticos do frontend
│   ├── index.html         # Página principal
│   ├── style.css          # Estilos CSS
│   └── script.js          # Lógica JavaScript
├── src/                   # Código do servidor
│   └── server.js          # Servidor Express
├── package.json           # Configurações e dependências
└── node_modules/          # Dependências instaladas (gerado automaticamente)
```

### Detalhamento dos Arquivos

#### Frontend (`/public`)
- **`index.html`**: Estrutura HTML completa com formulários, lista de tarefas, modal de edição e elementos de UI
- **`style.css`**: Estilos CSS organizados com variáveis, responsividade e animações
- **`script.js`**: Classe JavaScript `TodoApp` com toda a lógica de gerenciamento de tarefas

#### Backend (`/src`)
- **`server.js`**: Servidor Express com rotas REST API completas (GET, POST, PUT, DELETE)

## 🛠️ Como Rodar Localmente

### Pré-requisitos
- Node.js (versão 14 ou superior)
- npm (geralmente vem com Node.js)

### Passo a Passo

1. **Clone ou baixe o projeto**
   ```bash
   # Se usando Git
   git clone <url-do-repositorio>
   cd todo-webapp
   
   # Ou extraia o arquivo ZIP baixado e navegue até a pasta
   ```

2. **Instale as dependências**
   ```bash
   npm install
   ```

3. **Inicie o servidor**
   ```bash
   npm start
   ```

4. **Acesse a aplicação**
   - Abra seu navegador
   - Navegue para: `http://localhost:3000`
   - A aplicação estará rodando e pronta para uso!

### Scripts Disponíveis

- `npm start`: Inicia o servidor de produção
- `npm run dev`: Inicia o servidor de desenvolvimento (mesmo que start)

## 💡 Funcionalidades

### ✅ Implementadas

1. **Criar Tarefas**
   - Formulário com título (obrigatório) e descrição (opcional)
   - Validação de campos
   - Feedback visual de sucesso/erro

2. **Listar Tarefas**
   - Exibição organizada com título, descrição e data de criação
   - Estatísticas em tempo real (total, pendentes, concluídas)
   - Estado vazio com mensagem amigável

3. **Marcar como Concluída**
   - Checkbox interativo com animação
   - Efeito visual de riscado para tarefas concluídas
   - Atualização automática das estatísticas

4. **Editar Tarefas**
   - Modal elegante para edição
   - Preserva dados existentes
   - Validação de campos

5. **Excluir Tarefas**
   - Confirmação antes da exclusão
   - Botão para limpar todas as concluídas
   - Feedback visual

6. **Filtros**
   - Visualizar todas as tarefas
   - Filtrar apenas pendentes
   - Filtrar apenas concluídas

7. **Persistência Local**
   - Dados salvos automaticamente no localStorage
   - Recuperação automática ao recarregar a página
   - Não perde dados ao fechar o navegador

### 🔄 Interface e Experiência

- **Design Responsivo**: Adapta-se a qualquer tamanho de tela
- **Animações Suaves**: Transições e hover effects
- **Notificações Toast**: Feedback visual para ações do usuário
- **Loading States**: Indicadores de carregamento
- **Atalhos de Teclado**: ESC para fechar modais
- **Acessibilidade**: Elementos semânticos e navegação por teclado

## 🔮 Preparação para Banco de Dados

O projeto foi desenvolvido com arquitetura que facilita a futura migração para persistência em banco de dados:

### Backend Preparado

O arquivo `src/server.js` contém:

- **Rotas REST completas**: GET, POST, PUT, DELETE para `/api/todos`
- **Estrutura de dados padronizada**: Objetos com id, title, description, completed, createdAt, updatedAt
- **Tratamento de erros**: Respostas padronizadas com success/error
- **Validações**: Verificação de campos obrigatórios
- **Comentários TODO**: Indicações exatas onde adicionar código de banco de dados

### Pontos de Integração Identificados

1. **Conexão com Banco**
   ```javascript
   // TODO: Adicionar conexão com MongoDB ou PostgreSQL
   // const mongoose = require('mongoose'); // Para MongoDB
   // const { Pool } = require('pg'); // Para PostgreSQL
   ```

2. **Modelos de Dados**
   ```javascript
   // TODO: Definir schema/modelo da tarefa
   // const TodoSchema = new mongoose.Schema({ ... }); // MongoDB
   // CREATE TABLE todos (...); // PostgreSQL
   ```

3. **Operações CRUD**
   - Cada rota tem comentários indicando onde substituir dados mockados por queries reais
   - Estrutura de resposta já padronizada
   - Tratamento de erros já implementado

### Migração Sugerida

Para migrar para banco de dados:

1. **Escolher tecnologia**: MongoDB (NoSQL) ou PostgreSQL (SQL)
2. **Instalar dependências**: `mongoose` ou `pg`
3. **Configurar conexão**: String de conexão e configurações
4. **Substituir dados mockados**: Seguir comentários TODO no código
5. **Atualizar frontend**: Alterar `USE_LOCAL_STORAGE = false` em `script.js`

## 🎨 Personalização

### Cores e Tema

As cores estão definidas como variáveis CSS em `:root` no arquivo `style.css`:

```css
:root {
    --color-primary: #2563eb;        /* Azul principal */
    --color-success: #10b981;        /* Verde de sucesso */
    --color-error: #ef4444;          /* Vermelho de erro */
    --color-warning: #f59e0b;        /* Amarelo de aviso */
    /* ... outras variáveis */
}
```

### Responsividade

Breakpoints configurados:
- Desktop: > 768px
- Tablet: 481px - 768px  
- Mobile: ≤ 480px

## 🐛 Solução de Problemas

### Problemas Comuns

1. **Servidor não inicia**
   - Verifique se o Node.js está instalado: `node --version`
   - Verifique se as dependências foram instaladas: `npm install`
   - Verifique se a porta 3000 está livre

2. **Página não carrega**
   - Confirme que o servidor está rodando
   - Acesse exatamente `http://localhost:3000`
   - Verifique o console do navegador para erros

3. **Tarefas não salvam**
   - Verifique se o localStorage está habilitado no navegador
   - Teste em modo anônimo/privado
   - Verifique o console para erros JavaScript

### Logs e Debug

- Logs do servidor aparecem no terminal onde executou `npm start`
- Logs do frontend aparecem no console do navegador (F12)
- Erros de rede aparecem na aba Network das ferramentas de desenvolvedor

## 🚀 Próximos Passos

### Melhorias Sugeridas

1. **Banco de Dados**
   - Implementar persistência com MongoDB ou PostgreSQL
   - Adicionar autenticação de usuários
   - Implementar sincronização em tempo real

2. **Funcionalidades**
   - Categorias/tags para tarefas
   - Datas de vencimento e lembretes
   - Prioridades (alta, média, baixa)
   - Busca e filtros avançados
   - Anexos de arquivos

3. **Interface**
   - Modo escuro/claro
   - Temas personalizáveis
   - Drag & drop para reordenar
   - Atalhos de teclado avançados

4. **Tecnologia**
   - Progressive Web App (PWA)
   - Notificações push
   - Sincronização offline
   - Testes automatizados

## 📄 Licença

Este projeto está sob a licença ISC. Veja o arquivo `package.json` para mais detalhes.

## 🤝 Contribuição

Contribuições são bem-vindas! Para contribuir:

1. Faça um fork do projeto
2. Crie uma branch para sua feature (`git checkout -b feature/AmazingFeature`)
3. Commit suas mudanças (`git commit -m 'Add some AmazingFeature'`)
4. Push para a branch (`git push origin feature/AmazingFeature`)
5. Abra um Pull Request

## 📞 Suporte

Se encontrar problemas ou tiver dúvidas:

1. Verifique a seção "Solução de Problemas" acima
2. Consulte os logs do servidor e navegador
3. Abra uma issue no repositório do projeto

---

**Desenvolvido com ❤️ usando Node.js, Express e JavaScript vanilla**

