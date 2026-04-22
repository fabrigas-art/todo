import express from 'express';
import { authenticateToken } from '../middleware/auth.middleware.js';
import { 
    getAllTodos, 
    createTodo, 
    deleteTodo, 
    toggleTodo, 
    updateTodo, 
    deleteAllTodos 
} from '../controller/todo.controller.js';

const router = express.Router();

// Apply authentication middleware to all routes
router.use(authenticateToken);

router.get('/', getAllTodos);
router.post('/', createTodo);
router.put('/:id', updateTodo);
router.patch('/:id/toggle', toggleTodo);
router.delete('/:id', deleteTodo);
router.delete('/', deleteAllTodos);

export default router;