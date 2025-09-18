/**
 * To-Do List WebApp - Backend Server
 * 
 * Este servidor Express fornece uma API REST para gerenciar tarefas.
 * Atualmente usa dados mockados em memória, mas está preparado para
 * futura integração com banco de dados (MongoDB ou PostgreSQL).
 */

const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware para parsing de JSON
app.use(express.json());

// Middleware para servir arquivos estáticos
app.use(express.static(path.join(__dirname, '../public')));

// Middleware para CORS (permitir requisições do frontend)
app.use((req, res, next) => {
    res.header('Access-Control-Allow-Origin', '*');
    res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
    res.header('Access-Control-Allow-Headers', 'Origin, X-Requested-With, Content-Type, Accept');
    
    if (req.method === 'OPTIONS') {
        res.sendStatus(200);
    } else {
        next();
    }
});

// Dados mockados para simular um banco de dados
// TODO: Substituir por conexão com MongoDB ou PostgreSQL
let todos = [
    {
        id: 1,
        title: 'Exemplo de tarefa',
        description: 'Esta é uma tarefa de exemplo',
        completed: false,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
    }
];

// Contador para IDs únicos (será substituído por auto-increment do DB)
let nextId = 2;

/**
 * ROTAS DA API
 */

// GET /api/todos - Listar todas as tarefas
app.get('/api/todos', (req, res) => {
    try {
        // TODO: Implementar busca no banco de dados
        // const todos = await TodoModel.find().sort({ createdAt: -1 });
        
        res.json({
            success: true,
            data: todos,
            message: 'Tarefas recuperadas com sucesso'
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Erro interno do servidor',
            error: error.message
        });
    }
});

// GET /api/todos/:id - Buscar tarefa por ID
app.get('/api/todos/:id', (req, res) => {
    try {
        const id = parseInt(req.params.id);
        
        // TODO: Implementar busca por ID no banco de dados
        // const todo = await TodoModel.findById(id);
        const todo = todos.find(t => t.id === id);
        
        if (!todo) {
            return res.status(404).json({
                success: false,
                message: 'Tarefa não encontrada'
            });
        }
        
        res.json({
            success: true,
            data: todo,
            message: 'Tarefa encontrada'
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Erro interno do servidor',
            error: error.message
        });
    }
});

// POST /api/todos - Criar nova tarefa
app.post('/api/todos', (req, res) => {
    try {
        const { title, description } = req.body;
        
        // Validação básica
        if (!title || title.trim() === '') {
            return res.status(400).json({
                success: false,
                message: 'Título da tarefa é obrigatório'
            });
        }
        
        // TODO: Implementar criação no banco de dados
        // const newTodo = new TodoModel({ title, description });
        // const savedTodo = await newTodo.save();
        
        const newTodo = {
            id: nextId++,
            title: title.trim(),
            description: description ? description.trim() : '',
            completed: false,
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString()
        };
        
        todos.push(newTodo);
        
        res.status(201).json({
            success: true,
            data: newTodo,
            message: 'Tarefa criada com sucesso'
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Erro interno do servidor',
            error: error.message
        });
    }
});

// PUT /api/todos/:id - Atualizar tarefa
app.put('/api/todos/:id', (req, res) => {
    try {
        const id = parseInt(req.params.id);
        const { title, description, completed } = req.body;
        
        // TODO: Implementar atualização no banco de dados
        // const updatedTodo = await TodoModel.findByIdAndUpdate(id, updateData, { new: true });
        
        const todoIndex = todos.findIndex(t => t.id === id);
        
        if (todoIndex === -1) {
            return res.status(404).json({
                success: false,
                message: 'Tarefa não encontrada'
            });
        }
        
        // Atualizar apenas os campos fornecidos
        if (title !== undefined) todos[todoIndex].title = title.trim();
        if (description !== undefined) todos[todoIndex].description = description.trim();
        if (completed !== undefined) todos[todoIndex].completed = Boolean(completed);
        todos[todoIndex].updatedAt = new Date().toISOString();
        
        res.json({
            success: true,
            data: todos[todoIndex],
            message: 'Tarefa atualizada com sucesso'
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Erro interno do servidor',
            error: error.message
        });
    }
});

// DELETE /api/todos/:id - Excluir tarefa
app.delete('/api/todos/:id', (req, res) => {
    try {
        const id = parseInt(req.params.id);
        
        // TODO: Implementar exclusão no banco de dados
        // const deletedTodo = await TodoModel.findByIdAndDelete(id);
        
        const todoIndex = todos.findIndex(t => t.id === id);
        
        if (todoIndex === -1) {
            return res.status(404).json({
                success: false,
                message: 'Tarefa não encontrada'
            });
        }
        
        const deletedTodo = todos.splice(todoIndex, 1)[0];
        
        res.json({
            success: true,
            data: deletedTodo,
            message: 'Tarefa excluída com sucesso'
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Erro interno do servidor',
            error: error.message
        });
    }
});

// Rota para servir o frontend
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, '../public/index.html'));
});

// Middleware para rotas não encontradas
app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: 'Rota não encontrada'
    });
});

// Iniciar servidor
app.listen(PORT, '0.0.0.0', () => {
    console.log(`🚀 Servidor rodando na porta ${PORT}`);
    console.log(`📱 Acesse: http://localhost:${PORT}`);
    console.log(`🔗 API: http://localhost:${PORT}/api/todos`);
});

module.exports = app;

