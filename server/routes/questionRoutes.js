import express from 'express';
import { getAllQuestions, addQuestion, updateQuestion, deleteQuestion, saveResult, getUserResults } from '../controllers/questionController.js';
import { verifyToken, verifyAdmin } from '../middleware/authMiddleware.js';

const router = express.Router();

// Public (or protected for participants)
router.get('/', verifyToken, getAllQuestions);
router.post('/results', verifyToken, saveResult);
router.get('/results', verifyToken, getUserResults);

// Admin only
router.post('/', [verifyToken, verifyAdmin], addQuestion);
router.put('/:id', [verifyToken, verifyAdmin], updateQuestion);
router.delete('/:id', [verifyToken, verifyAdmin], deleteQuestion);

export default router;
