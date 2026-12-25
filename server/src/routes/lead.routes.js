const express = require('express');
const router = express.Router();
const { createLead, getLeads, updateLeadStatus } = require('../controllers/lead.controller');
const { verifyToken, requireRole } = require('../middlewares/auth.middleware');
const { leadLimiter } = require('../middlewares/rateLimiter.middleware');
const { validate, leadValidators } = require('../middlewares/validation.middleware');

// Public inquiry submission
router.post('/', leadLimiter, validate(leadValidators.createLead), createLead);

// Admin-protected lead management
router.get('/admin', verifyToken, requireRole('SUPER_ADMIN', 'ADMIN'), getLeads);
router.patch('/admin/:id', verifyToken, requireRole('SUPER_ADMIN', 'ADMIN'), updateLeadStatus);

module.exports = router;
