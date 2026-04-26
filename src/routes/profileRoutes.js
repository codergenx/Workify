const express = require('express');
const profileController = require('../controllers/profileController');
const { verifyToken, restrictTo } = require('../middlewares/authMiddleware');

const router = express.Router();

router.get('/', profileController.searchProfiles);

// Protected routes (WORKER only)
// Note: router.use(verifyToken) applies to all routes below it
router.get('/me', verifyToken, restrictTo('WORKER'), profileController.getMyProfile);

router.get('/:id', profileController.getProfile);

router.post('/', verifyToken, restrictTo('WORKER'), profileController.createProfile);
router.put('/', verifyToken, restrictTo('WORKER'), profileController.updateProfile);
router.delete('/', verifyToken, restrictTo('WORKER'), profileController.deleteProfile);

module.exports = router;
