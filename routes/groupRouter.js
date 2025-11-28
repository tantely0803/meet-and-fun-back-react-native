const express = require ('express');
const { auth }  = require ('../middleware/auth.js')

const {
    createGroup,
    getGroup,
    getGroupByMember,
    getMemberGroup
} = require ('../controller/GroupController.js');

const router = express.Router();

router.post('/creategroup', auth,  createGroup);
router.get('/getgroup', auth,  getGroup);
router.get('/getgroupbymember', auth,  getGroupByMember);
router.get('/getmembergroup', auth,  getMemberGroup);

module.exports = router;