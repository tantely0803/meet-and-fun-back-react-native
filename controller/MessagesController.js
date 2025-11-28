const Messages = require ('../models/Messages.js');

//create m
exports.addMessage = async (req, res) => {

    const { conversationId, uid, message } = req.body
    let info = {
        conversationId,
        uid,
        message
    }
    const m = await Messages.create(info)
    res.status(200).send(m)
}

//get all m
exports.getAllMessageByConversation = async (req, res) => {
    let idConversation = req.params.idConversation //conversation id
    let m = await Messages.findAll({ where: { conversationId: idConversation } })
    res.status(200).send(m)
}


//update m
exports.updateMessage = async (req, res) => {
    let id = req.params.id
    let m = await Messages.update(req.body, { where: { id: id } })
    res.status(200).send(m)
}

//delete m
exports.deleteMessage = async (req, res) => {
    let id = req.params.id
    await Messages.destroy({ where: { id: id } })
    res.status(200).send("Messages ", id, " deleted")
}



