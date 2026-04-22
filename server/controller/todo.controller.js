import * as todoService from '../services/todo.services.js';

export const getAllTodos = async (req, res, next) => {
    try {
        const userId = req.user.userId;
        const todos = await todoService.getTodos(userId);
        res.json({
            success: true,
            data: todos
        });
    } catch (error) {
        next(error);
    }
};

export const createTodo = async (req, res, next) => {
    try {
        const { title } = req.body;
        const userId = req.user.userId;
        
        if (!title) {
            return res.status(400).json({ 
                success: false, 
                message: 'Title is required' 
            });
        }
        
        const newTodo = await todoService.createTodo(title, userId);
        res.status(201).json({
            success: true,
            data: newTodo
        });
    } catch (error) {
        next(error);
    }
};

export const deleteTodo = async (req, res, next) => {
    try {
        const { id } = req.params;
        const userId = req.user.userId;
        
        await todoService.deleteTodoById(id, userId);
        res.json({
            success: true,
            message: 'Todo deleted successfully'
        });
    } catch (error) {
        next(error);
    }
};

export const toggleTodo = async (req, res, next) => {
    try {
        const { id } = req.params;
        const userId = req.user.userId;
        
        const updatedTodo = await todoService.toggleTodo(id, userId);
        res.json({
            success: true,
            data: updatedTodo
        });
    } catch (error) {
        next(error);
    }
};

export const updateTodo = async (req, res, next) => {
    try {
        const { id } = req.params;
        const { title } = req.body;
        const userId = req.user.userId;
        
        if (!title) {
            return res.status(400).json({ 
                success: false, 
                message: 'Title is required' 
            });
        }
        
        const todo = await todoService.getTodos(userId);
        const currentTodo = todo.find(t => t.id == id);
        
        if (!currentTodo) {
            return res.status(404).json({ 
                success: false, 
                message: 'Todo not found' 
            });
        }
        
        const updatedTodo = await todoService.updateTodo(id, title, currentTodo.completed, userId);
        res.json({
            success: true,
            data: updatedTodo
        });
    } catch (error) {
        next(error);
    }
};

export const deleteAllTodos = async (req, res, next) => {
    try {
        const userId = req.user.userId;
        
        await todoService.deleteAllTodos(userId);
        res.json({
            success: true,
            message: 'All todos deleted successfully'
        });
    } catch (error) {
        next(error);
    }
};
