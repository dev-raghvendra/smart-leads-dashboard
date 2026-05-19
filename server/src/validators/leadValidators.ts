import { body, param, query } from 'express-validator';

const leadStatuses = ['New', 'Contacted', 'Qualified', 'Lost'];
const leadSources = ['Website', 'Instagram', 'Referral'];

export const createLeadValidator = [
  body('name').trim().notEmpty().withMessage('Name is required'),
  body('email').isEmail().withMessage('Valid email is required').normalizeEmail(),
  body('status').optional().isIn(leadStatuses).withMessage('Invalid status'),
  body('source').isIn(leadSources).withMessage('Invalid source'),
];

export const updateLeadValidator = [
  param('id').isMongoId().withMessage('Invalid lead ID'),
  body('name').optional().trim().notEmpty().withMessage('Name cannot be empty'),
  body('email').optional().isEmail().withMessage('Valid email is required').normalizeEmail(),
  body('status').optional().isIn(leadStatuses).withMessage('Invalid status'),
  body('source').optional().isIn(leadSources).withMessage('Invalid source'),
];

export const leadIdValidator = [param('id').isMongoId().withMessage('Invalid lead ID')];

export const listLeadsValidator = [
  query('page').optional().isInt({ min: 1 }).withMessage('Page must be a positive integer'),
  query('status').optional().isIn(leadStatuses).withMessage('Invalid status filter'),
  query('source').optional().isIn(leadSources).withMessage('Invalid source filter'),
  query('search').optional().trim(),
  query('sort').optional().isIn(['latest', 'oldest']).withMessage('Sort must be latest or oldest'),
];
