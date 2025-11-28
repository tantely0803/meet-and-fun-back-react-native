const express = require ('express');

const {
    addUser,
    getAllUser,
    getOneUser,
    updateUser,
    deleteUser
} = require ('../controller/UserController.js');

const router = express.Router();

router.post('/create', addUser)
router.get('/findAll', getAllUser)
router.get('/findBy/:id', getOneUser)
router.put('/:id', updateUser)
router.delete('/:id', deleteUser)

module.exports = router;