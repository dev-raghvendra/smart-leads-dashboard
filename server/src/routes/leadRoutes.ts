import { Router } from 'express';
import {
  getLeads,
  getLead,
  createLead,
  updateLead,
  deleteLead,
  exportLeadsCsv,
} from '../controllers/leadController';
import { protect } from '../middleware/auth';
import { validate } from '../middleware/validate';
import {
  createLeadValidator,
  updateLeadValidator,
  leadIdValidator,
  listLeadsValidator,
} from '../validators/leadValidators';

const router = Router();

router.use(protect);

router.get('/', validate(listLeadsValidator), getLeads);
router.get('/export', validate(listLeadsValidator), exportLeadsCsv);
router.get('/:id', validate(leadIdValidator), getLead);
router.post('/', validate(createLeadValidator), createLead);
router.put('/:id', validate(updateLeadValidator), updateLead);
router.delete('/:id', validate(leadIdValidator), deleteLead);

export default router;
