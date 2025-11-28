const express = require ('express');

//const auth = require('../middleware/auth');
const { auth }  = require ('../middleware/auth.js')

const {
    getNotification,
    getNbNotificationNotView,
    updateNotification
} = require ('../controller/NotificationController.js');

const router = express.Router();

router.get('/getnotification', auth,  getNotification)
router.get('/getnbnotificationnotview', auth,  getNbNotificationNotView)
router.put('/updatenotification', auth,  updateNotification)

module.exports = router;