const express = require ('express');

const {
    addMessage,
    getAllMessageByConversation,
    updateMessage,
    deleteMessage
} = require ('../controller/MessagesController.js');

const router = express.Router();

router.post('/create', addMessage)
router.get('/findBy/:idConversation', getAllMessageByConversation) //pass conversation id
router.put('/:id', updateMessage)
router.delete('/:id', deleteMessage)

module.exports = router;