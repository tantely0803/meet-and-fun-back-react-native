const express = require ('express');

const {
    addConversation,
    getAllConveration,
    getOneConversation,
    updateConversation,
    deleteConversation
} = require ('../controller/ConversationController.js');

const router = express.Router();

router.post('/create', addConversation)
router.get('/findAll', getAllConveration)
router.get('/findBy/:id', getOneConversation)
router.put('/:id', updateConversation)
router.delete('/:id', deleteConversation)

module.exports = router;