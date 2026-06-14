import express from 'express';
import * as classController from '../controllers/classController';
import { auth, authorize } from '../middleware/auth';

const router = express.Router();

router.get('/', auth, classController.getAllClasses);
router.get('/:id', auth, classController.getClassById);
router.post('/', auth, authorize('admin'), classController.createClass);
router.put('/:id', auth, authorize('admin'), classController.updateClass);
router.delete('/:id', auth, authorize('admin'), classController.deleteClass);

export default router;
