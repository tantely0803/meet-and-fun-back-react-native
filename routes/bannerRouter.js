const express = require ('express');
const { auth }  = require ('../middleware/auth.js');

const {
    getBanner
} = require ('../controller/BannerController.js');

const router = express.Router();

router.route("/getbanner").put(auth, getBanner);

module.exports = router;