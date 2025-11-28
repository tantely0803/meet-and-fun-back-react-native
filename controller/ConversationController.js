const Conversation = require ('../models/Conversation.js');

//create conversation
exports.addConversation = async (req, res) => {
    
    const { name, participants } = req.body
    let info = {
        name,
        participants
    }
    const conversation = await Conversation.create(info)
    res.status(200).send(conversation)
}

//get all conversation
exports.getAllConveration = async (req, res) => {
    let conversation = await Conversation.findAll({})
    res.status(200).send(conversation)
}


//get single conversation
exports.getOneConversation = async (req, res) => {
    let id = req.params.id
    let conversation = await Conversation.findOne({ where: { id: id } })
    res.status(200).send(conversation)
}

//update conversation
exports.updateConversation = async (req, res) => {
    let id = req.params.id
    let conversation = await Conversation.update(req.body, { where: { id: id } })
    res.status(200).send(conversation)
}

//delete conversation
exports.deleteConversation = async (req, res) => {
    let id = req.params.id
    await Conversation.destroy({ where: { id: id } })
    res.status(200).send("Conversation ", id, " deleted")
}



