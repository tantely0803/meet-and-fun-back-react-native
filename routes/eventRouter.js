const express = require ('express');
const { auth }  = require ('../middleware/auth.js')

const {
    //getEventHomepage,
    createEvent,
    //getEventMember,
    getEvent
} = require ('../controller/EventController.js');

const router = express.Router();

router.route("/createevent").get(auth, createEvent);
router.route("/getevent").get(auth, getEvent);


module.exports = router;