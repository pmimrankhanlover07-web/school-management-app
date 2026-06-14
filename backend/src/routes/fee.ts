import express from 'express';
import * as feeController from '../controllers/feeController';
import { auth, authorize } from '../middleware/auth';

const router = express.Router();

router.get('/', auth, feeController.getAllFees);
router.get('/student/:studentId', auth, feeController.getFeeByStudent);
router.get('/report/summary', auth, authorize('finance', 'admin'), feeController.getFeeReport);
router.post('/', auth, authorize('finance', 'admin'), feeController.createFee);
router.put('/:id', auth, authorize('finance', 'admin'), feeController.updateFeeStatus);

export default router;
