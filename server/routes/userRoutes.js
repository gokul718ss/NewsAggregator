const express = require('express');
const router = express.Router();
const { updatePreferences } = require('../controllers/usercontroller');

router.put('/preferences', updatePreferences);

module.exports = router;
