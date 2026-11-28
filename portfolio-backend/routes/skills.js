const express = require('express');
const router = express.Router();
const skillsController = require('../controllers/skillController');
const { isAuthenticated } = require('../middleware/auth');

router.get('/', skillsController.getSkills);

router.get('/category/:category', skillsController.getSkillsByCategory);

router.post('/', isAuthenticated, skillsController.createSkill);

router.put('/:id', isAuthenticated, skillsController.updateSkill);

router.delete('/:id', isAuthenticated, skillsController.deleteSkill);

module.exports = router;