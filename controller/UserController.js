const User = require ('../models/User.js');

//create user
exports.addUser = async (req, res) => {

    const { firstName, lastName, email, password } = req.body
    let info = {
        firstName,
        lastName,
        email,
        password,
    }
    const user = await User.create(info)
    res.status(200).send(user)
}

//get all users
exports.getAllUser = async (req, res) => {
    let user = await User.findAll({})
    res.status(200).send(user)
}


//get single user
exports.getOneUser = async (req, res) => {
    let id = req.params.id
    let user = await User.findOne({ where: { id: id } })
    res.status(200).send(user)
}

//update user
exports.updateUser = async (req, res) => {
    let id = req.params.id
    let user = await User.update(req.body, { where: { id: id } })
    res.status(200).send(user)
}

//delete user
exports.deleteUser = async (req, res) => {
    let id = req.params.id
    await User.destroy({ where: { id: id } })
    res.status(200).send("User ", id, " deleted")
}



