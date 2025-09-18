/**
 * To-Do List WebApp - JavaScript Frontend
 * 
 * Este arquivo contém toda a lógica do frontend, incluindo:
 * - Gerenciamento de tarefas (CRUD)
 * - Persistência local com localStorage
 * - Comunicação com API backend (preparado para futura implementação)
 * - Interface de usuário interativa
 */

class TodoApp {
    constructor() {
        // Configurações
        this.API_BASE_URL = '/api/todos';
        this.STORAGE_KEY = 'todoapp_tasks';
        this.USE_LOCAL_STORAGE = true; // Mudar para false quando backend estiver pronto
        
        // Estado da aplicação
        this.tasks = [];
        this.currentFilter = 'all';
        this.editingTaskId = null;
        
        // Elementos DOM
        this.elements = {
            // Formulário de adicionar tarefa
            addTaskForm: document.getElementById('addTaskForm'),
            taskTitle: document.getElementById('taskTitle'),
            taskDescription: document.getElementById('taskDescription'),
            
            // Filtros e estatísticas
            totalTasks: document.getElementById('totalTasks'),
            pendingTasks: document.getElementById('pendingTasks'),
            completedTasks: document.getElementById('completedTasks'),
            filterButtons: document.querySelectorAll('.filters__button'),
            clearCompleted: document.getElementById('clearCompleted'),
            
            // Lista de tarefas
            tasksList: document.getElementById('tasksList'),
            emptyState: document.getElementById('emptyState'),
            
            // Modal de edição
            editModal: document.getElementById('editModal'),
            modalOverlay: document.getElementById('modalOverlay'),
            modalClose: document.getElementById('modalClose'),
            editTaskForm: document.getElementById('editTaskForm'),
            editTaskTitle: document.getElementById('editTaskTitle'),
            editTaskDescription: document.getElementById('editTaskDescription'),
            cancelEdit: document.getElementById('cancelEdit'),
            
            // Loading e notificações
            loading: document.getElementById('loading'),
            toastContainer: document.getElementById('toastContainer')
        };
        
        this.init();
    }
    
    /**
     * Inicializa a aplicação
     */
    async init() {
        this.bindEvents();
        await this.loadTasks();
        this.updateUI();
        
        console.log('📱 To-Do App inicializado com sucesso!');
    }
    
    /**
     * Vincula eventos aos elementos DOM
     */
    bindEvents() {
        // Formulário de adicionar tarefa
        this.elements.addTaskForm.addEventListener('submit', (e) => {
            e.preventDefault();
            this.handleAddTask();
        });
        
        // Botões de filtro
        this.elements.filterButtons.forEach(button => {
            button.addEventListener('click', (e) => {
                this.handleFilterChange(e.target.dataset.filter);
            });
        });
        
        // Limpar tarefas concluídas
        this.elements.clearCompleted.addEventListener('click', () => {
            this.handleClearCompleted();
        });
        
        // Modal de edição
        this.elements.modalOverlay.addEventListener('click', () => {
            this.closeEditModal();
        });
        
        this.elements.modalClose.addEventListener('click', () => {
            this.closeEditModal();
        });
        
        this.elements.cancelEdit.addEventListener('click', () => {
            this.closeEditModal();
        });
        
        this.elements.editTaskForm.addEventListener('submit', (e) => {
            e.preventDefault();
            this.handleEditTask();
        });
        
        // Atalhos de teclado
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                this.closeEditModal();
            }
        });
    }
    
    /**
     * Carrega tarefas do localStorage ou API
     */
    async loadTasks() {
        this.showLoading();
        
        try {
            if (this.USE_LOCAL_STORAGE) {
                // Carregar do localStorage
                const stored = localStorage.getItem(this.STORAGE_KEY);
                this.tasks = stored ? JSON.parse(stored) : [];
            } else {
                // TODO: Carregar da API quando backend estiver pronto
                const response = await fetch(this.API_BASE_URL);
                const data = await response.json();
                this.tasks = data.success ? data.data : [];
            }
        } catch (error) {
            console.error('Erro ao carregar tarefas:', error);
            this.showToast('Erro ao carregar tarefas', 'error');
            this.tasks = [];
        } finally {
            this.hideLoading();
        }
    }
    
    /**
     * Salva tarefas no localStorage ou API
     */
    async saveTasks() {
        try {
            if (this.USE_LOCAL_STORAGE) {
                // Salvar no localStorage
                localStorage.setItem(this.STORAGE_KEY, JSON.stringify(this.tasks));
            } else {
                // TODO: Sincronizar com API quando backend estiver pronto
                // await fetch(this.API_BASE_URL, { method: 'POST', ... });
            }
        } catch (error) {
            console.error('Erro ao salvar tarefas:', error);
            this.showToast('Erro ao salvar tarefas', 'error');
        }
    }
    
    /**
     * Adiciona nova tarefa
     */
    async handleAddTask() {
        const title = this.elements.taskTitle.value.trim();
        const description = this.elements.taskDescription.value.trim();
        
        if (!title) {
            this.showToast('Título da tarefa é obrigatório', 'warning');
            return;
        }
        
        this.showLoading();
        
        try {
            const newTask = {
                id: Date.now(), // Usar timestamp como ID temporário
                title,
                description,
                completed: false,
                createdAt: new Date().toISOString(),
                updatedAt: new Date().toISOString()
            };
            
            if (this.USE_LOCAL_STORAGE) {
                // Adicionar localmente
                this.tasks.push(newTask);
                await this.saveTasks();
            } else {
                // TODO: Enviar para API quando backend estiver pronto
                const response = await fetch(this.API_BASE_URL, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ title, description })
                });
                const data = await response.json();
                
                if (data.success) {
                    this.tasks.push(data.data);
                } else {
                    throw new Error(data.message);
                }
            }
            
            // Limpar formulário
            this.elements.addTaskForm.reset();
            
            // Atualizar UI
            this.updateUI();
            this.showToast('Tarefa adicionada com sucesso!', 'success');
            
        } catch (error) {
            console.error('Erro ao adicionar tarefa:', error);
            this.showToast('Erro ao adicionar tarefa', 'error');
        } finally {
            this.hideLoading();
        }
    }
    
    /**
     * Alterna status de conclusão da tarefa
     */
    async toggleTaskCompletion(taskId) {
        this.showLoading();
        
        try {
            const taskIndex = this.tasks.findIndex(task => task.id === taskId);
            if (taskIndex === -1) return;
            
            this.tasks[taskIndex].completed = !this.tasks[taskIndex].completed;
            this.tasks[taskIndex].updatedAt = new Date().toISOString();
            
            if (this.USE_LOCAL_STORAGE) {
                await this.saveTasks();
            } else {
                // TODO: Atualizar via API quando backend estiver pronto
                const response = await fetch(`${this.API_BASE_URL}/${taskId}`, {
                    method: 'PUT',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ completed: this.tasks[taskIndex].completed })
                });
                
                if (!response.ok) {
                    throw new Error('Erro ao atualizar tarefa');
                }
            }
            
            this.updateUI();
            
        } catch (error) {
            console.error('Erro ao atualizar tarefa:', error);
            this.showToast('Erro ao atualizar tarefa', 'error');
        } finally {
            this.hideLoading();
        }
    }
    
    /**
     * Abre modal de edição
     */
    openEditModal(taskId) {
        const task = this.tasks.find(t => t.id === taskId);
        if (!task) return;
        
        this.editingTaskId = taskId;
        this.elements.editTaskTitle.value = task.title;
        this.elements.editTaskDescription.value = task.description || '';
        
        this.elements.editModal.classList.add('modal--active');
        this.elements.editTaskTitle.focus();
    }
    
    /**
     * Fecha modal de edição
     */
    closeEditModal() {
        this.elements.editModal.classList.remove('modal--active');
        this.editingTaskId = null;
        this.elements.editTaskForm.reset();
    }
    
    /**
     * Salva edição da tarefa
     */
    async handleEditTask() {
        if (!this.editingTaskId) return;
        
        const title = this.elements.editTaskTitle.value.trim();
        const description = this.elements.editTaskDescription.value.trim();
        
        if (!title) {
            this.showToast('Título da tarefa é obrigatório', 'warning');
            return;
        }
        
        this.showLoading();
        
        try {
            const taskIndex = this.tasks.findIndex(task => task.id === this.editingTaskId);
            if (taskIndex === -1) return;
            
            this.tasks[taskIndex].title = title;
            this.tasks[taskIndex].description = description;
            this.tasks[taskIndex].updatedAt = new Date().toISOString();
            
            if (this.USE_LOCAL_STORAGE) {
                await this.saveTasks();
            } else {
                // TODO: Atualizar via API quando backend estiver pronto
                const response = await fetch(`${this.API_BASE_URL}/${this.editingTaskId}`, {
                    method: 'PUT',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ title, description })
                });
                
                if (!response.ok) {
                    throw new Error('Erro ao atualizar tarefa');
                }
            }
            
            this.closeEditModal();
            this.updateUI();
            this.showToast('Tarefa atualizada com sucesso!', 'success');
            
        } catch (error) {
            console.error('Erro ao editar tarefa:', error);
            this.showToast('Erro ao editar tarefa', 'error');
        } finally {
            this.hideLoading();
        }
    }
    
    /**
     * Exclui tarefa
     */
    async deleteTask(taskId) {
        if (!confirm('Tem certeza que deseja excluir esta tarefa?')) {
            return;
        }
        
        this.showLoading();
        
        try {
            if (this.USE_LOCAL_STORAGE) {
                this.tasks = this.tasks.filter(task => task.id !== taskId);
                await this.saveTasks();
            } else {
                // TODO: Excluir via API quando backend estiver pronto
                const response = await fetch(`${this.API_BASE_URL}/${taskId}`, {
                    method: 'DELETE'
                });
                
                if (response.ok) {
                    this.tasks = this.tasks.filter(task => task.id !== taskId);
                } else {
                    throw new Error('Erro ao excluir tarefa');
                }
            }
            
            this.updateUI();
            this.showToast('Tarefa excluída com sucesso!', 'success');
            
        } catch (error) {
            console.error('Erro ao excluir tarefa:', error);
            this.showToast('Erro ao excluir tarefa', 'error');
        } finally {
            this.hideLoading();
        }
    }
    
    /**
     * Muda filtro ativo
     */
    handleFilterChange(filter) {
        this.currentFilter = filter;
        
        // Atualizar botões de filtro
        this.elements.filterButtons.forEach(button => {
            button.classList.toggle('filters__button--active', button.dataset.filter === filter);
        });
        
        this.updateTasksList();
    }
    
    /**
     * Remove todas as tarefas concluídas
     */
    async handleClearCompleted() {
        const completedTasks = this.tasks.filter(task => task.completed);
        
        if (completedTasks.length === 0) {
            this.showToast('Nenhuma tarefa concluída para remover', 'warning');
            return;
        }
        
        if (!confirm(`Tem certeza que deseja excluir ${completedTasks.length} tarefa(s) concluída(s)?`)) {
            return;
        }
        
        this.showLoading();
        
        try {
            this.tasks = this.tasks.filter(task => !task.completed);
            await this.saveTasks();
            
            this.updateUI();
            this.showToast(`${completedTasks.length} tarefa(s) concluída(s) removida(s)!`, 'success');
            
        } catch (error) {
            console.error('Erro ao limpar tarefas concluídas:', error);
            this.showToast('Erro ao limpar tarefas concluídas', 'error');
        } finally {
            this.hideLoading();
        }
    }
    
    /**
     * Atualiza toda a interface
     */
    updateUI() {
        this.updateStats();
        this.updateTasksList();
        this.updateClearButton();
    }
    
    /**
     * Atualiza estatísticas
     */
    updateStats() {
        const total = this.tasks.length;
        const completed = this.tasks.filter(task => task.completed).length;
        const pending = total - completed;
        
        this.elements.totalTasks.textContent = total;
        this.elements.pendingTasks.textContent = pending;
        this.elements.completedTasks.textContent = completed;
    }
    
    /**
     * Atualiza lista de tarefas
     */
    updateTasksList() {
        const filteredTasks = this.getFilteredTasks();
        
        if (filteredTasks.length === 0) {
            this.elements.emptyState.style.display = 'block';
            this.elements.tasksList.style.display = 'none';
        } else {
            this.elements.emptyState.style.display = 'none';
            this.elements.tasksList.style.display = 'block';
            this.renderTasks(filteredTasks);
        }
    }
    
    /**
     * Retorna tarefas filtradas
     */
    getFilteredTasks() {
        switch (this.currentFilter) {
            case 'pending':
                return this.tasks.filter(task => !task.completed);
            case 'completed':
                return this.tasks.filter(task => task.completed);
            default:
                return this.tasks;
        }
    }
    
    /**
     * Renderiza lista de tarefas
     */
    renderTasks(tasks) {
        this.elements.tasksList.innerHTML = tasks.map(task => this.createTaskHTML(task)).join('');
        
        // Adicionar event listeners
        this.elements.tasksList.querySelectorAll('.task-item__checkbox').forEach(checkbox => {
            checkbox.addEventListener('click', (e) => {
                const taskId = parseInt(e.target.closest('.task-item').dataset.taskId);
                this.toggleTaskCompletion(taskId);
            });
        });
        
        this.elements.tasksList.querySelectorAll('.task-item__action--edit').forEach(button => {
            button.addEventListener('click', (e) => {
                const taskId = parseInt(e.target.closest('.task-item').dataset.taskId);
                this.openEditModal(taskId);
            });
        });
        
        this.elements.tasksList.querySelectorAll('.task-item__action--delete').forEach(button => {
            button.addEventListener('click', (e) => {
                const taskId = parseInt(e.target.closest('.task-item').dataset.taskId);
                this.deleteTask(taskId);
            });
        });
    }
    
    /**
     * Cria HTML para uma tarefa
     */
    createTaskHTML(task) {
        const createdDate = new Date(task.createdAt).toLocaleDateString('pt-BR');
        const createdTime = new Date(task.createdAt).toLocaleTimeString('pt-BR', { 
            hour: '2-digit', 
            minute: '2-digit' 
        });
        
        return `
            <div class="task-item ${task.completed ? 'task-item--completed' : ''}" data-task-id="${task.id}">
                <div class="task-item__checkbox ${task.completed ? 'task-item__checkbox--checked' : ''}" role="button" tabindex="0">
                    ${task.completed ? '<span class="task-item__checkbox-icon">✓</span>' : ''}
                </div>
                <div class="task-item__content">
                    <h3 class="task-item__title">${this.escapeHtml(task.title)}</h3>
                    ${task.description ? `<p class="task-item__description">${this.escapeHtml(task.description)}</p>` : ''}
                    <div class="task-item__meta">
                        Criada em ${createdDate} às ${createdTime}
                    </div>
                </div>
                <div class="task-item__actions">
                    <button class="task-item__action task-item__action--edit" title="Editar tarefa">
                        ✏️
                    </button>
                    <button class="task-item__action task-item__action--delete" title="Excluir tarefa">
                        🗑️
                    </button>
                </div>
            </div>
        `;
    }
    
    /**
     * Atualiza botão de limpar concluídas
     */
    updateClearButton() {
        const hasCompleted = this.tasks.some(task => task.completed);
        this.elements.clearCompleted.style.display = hasCompleted ? 'block' : 'none';
    }
    
    /**
     * Mostra indicador de loading
     */
    showLoading() {
        this.elements.loading.classList.add('loading--active');
    }
    
    /**
     * Esconde indicador de loading
     */
    hideLoading() {
        this.elements.loading.classList.remove('loading--active');
    }
    
    /**
     * Mostra notificação toast
     */
    showToast(message, type = 'success') {
        const toast = document.createElement('div');
        toast.className = `toast toast--${type}`;
        toast.textContent = message;
        
        this.elements.toastContainer.appendChild(toast);
        
        // Remover toast após 3 segundos
        setTimeout(() => {
            toast.remove();
        }, 3000);
    }
    
    /**
     * Escapa HTML para prevenir XSS
     */
    escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }
}

// Inicializar aplicação quando DOM estiver carregado
document.addEventListener('DOMContentLoaded', () => {
    window.todoApp = new TodoApp();
});

// Exportar para uso em testes (se necessário)
if (typeof module !== 'undefined' && module.exports) {
    module.exports = TodoApp;
}

