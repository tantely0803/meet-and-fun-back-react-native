//const jwt = require('jsonwebtoken');
//const Member = require('../models/Member');
//const ErrorResponse = require('../utils/errorResponse');
//module.exports = async function (req, res, next) {
const jwt = require ('jsonwebtoken');
const Member = require ('../models/Member.js');
const ErrorResponse = require ('../utiles/errorResponse.js');
    
exports.auth = async function (req, res, next) {

    let token;

    if (!token) {
        return next(new ErrorResponse("Not authorized to access this route", 401));
    }

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        const user = await Member.findById(decoded.id);

        req.user = user;
        

        if (!user) {
            return next(new ErrorResponse("No user found with this ID", 404));
        }

        next();
    } catch (error) {
        return next(new ErrorResponse("Not authorized to access this route", 401));
    }
}

