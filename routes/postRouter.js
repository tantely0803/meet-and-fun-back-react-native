const express = require ('express');
const { auth } = require ('../middleware/auth.js');

const {
    addPost,
    getPostHomePage,
    getPostReadMemberEvent,
    updateToogleLikePost,
} = require ('../controller/PostController.js');

const router = express.Router();

router.post('/createpost',auth, addPost)
router.get('/getposthomepage', auth,  getPostHomePage)
router.get('/getpostreadmemberevent', auth,  getPostReadMemberEvent)
router.get('/updatetooglelikepost', auth,  updateToogleLikePost)

module.exports = router;