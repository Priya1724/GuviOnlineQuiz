import db from '../config/db.js';

export const getAllQuestions = async (req, res) => {
    try {
        const [questions] = await db.execute('SELECT * FROM questions');
        res.status(200).json(questions);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching questions', error: error.message });
    }
};

export const addQuestion = async (req, res) => {
    const { text, options, correctOptionIndex } = req.body;

    try {
        const [result] = await db.execute(
            'INSERT INTO questions (text, options, correct_option_index) VALUES (?, ?, ?)',
            [text, JSON.stringify(options), correctOptionIndex]
        );
        res.status(201).json({ id: result.insertId, text, options, correctOptionIndex });
    } catch (error) {
        res.status(500).json({ message: 'Error adding question', error: error.message });
    }
};

export const updateQuestion = async (req, res) => {
    const { id } = req.params;
    const { text, options, correctOptionIndex } = req.body;

    try {
        await db.execute(
            'UPDATE questions SET text = ?, options = ?, correct_option_index = ? WHERE id = ?',
            [text, JSON.stringify(options), correctOptionIndex, id]
        );
        res.status(200).json({ message: 'Question updated successfully' });
    } catch (error) {
        res.status(500).json({ message: 'Error updating question', error: error.message });
    }
};

export const deleteQuestion = async (req, res) => {
    const { id } = req.params;

    try {
        await db.execute('DELETE FROM questions WHERE id = ?', [id]);
        res.status(200).json({ message: 'Question deleted successfully' });
    } catch (error) {
        res.status(500).json({ message: 'Error deleting question', error: error.message });
    }
};

export const saveResult = async (req, res) => {
    const { score, total } = req.body;
    const userId = req.userId;

    try {
        await db.execute(
            'INSERT INTO results (user_id, score, total_questions) VALUES (?, ?, ?)',
            [userId, score, total]
        );
        res.status(201).json({ message: 'Result saved successfully' });
    } catch (error) {
        res.status(500).json({ message: 'Error saving result', error: error.message });
    }
};

export const getUserResults = async (req, res) => {
    const userId = req.userId;
    try {
        const [results] = await db.execute('SELECT * FROM results WHERE user_id = ? ORDER BY created_at DESC', [userId]);
        res.status(200).json(results);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching results', error: error.message });
    }
};
