const express = require ('express');
const { check } = require ('express-validator');
const { auth }  = require ('../middleware/auth.js')

const {
    loadMember,
    registerMember,
    registerPartener,
    login,
    getMember,
    getMemberHomePage,
    getPartenerHomePage,
    getLikeMember,
    getPartener,
    getReadMember,
    updateToogleMember,
    checkEmail,
    checkCode,
    updatePassword,
    updateMember,
} = require ('../controller/AuthController.js');

const router = express.Router();

router.get("/loadmember").get(auth , loadMember);

router.post('/registermember', registerMember)
router.post('/registerpartener', registerPartener)

router.post('/login', [check('email', 'Please provide a valid email address').isEmail(), check('password', 'Please provide a password').exists()],  login)

router.get('/getlikemember', auth,  getLikeMember)
router.get("/checkemail/:email",checkEmail);
router.get("/checkcode/:email/:code",checkCode);
router.put("/updatePassword/:email/:password",updatePassword);

router.get('/getmember', auth,  getMember)
router.get('/getmemberhomepage', auth,  getMemberHomePage)
router.get('/getpartenerhomepage', auth,  getPartenerHomePage)
router.get('/getpartener', auth,  getPartener)
router.get('/getreadmember', auth,  getReadMember)

router.get('/updatetooglelikemember', auth,  updateToogleMember)
router.put('/updatemember', auth,  updateMember)

module.exports = router;