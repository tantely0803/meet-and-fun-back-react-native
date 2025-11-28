const Group = require ('../models/Group.js');
const Member = require ('../models/Member.js');
const MemberGroup = require ('../models/MemberGroup.js');

exports.createGroup = async (req, res) => {
    try {
        const member = await Member.findById(req.user.id);

        const newGroup = new Group();
        newGroup.name = req.body.name
        newGroup.createdBy = member
        
        const savedNewGroup = await newGroup.save();
        res.status(200).json(savedNewGroup);
    }

    catch (error) {
        next(error);
    }
}

exports.getGroup = async (req, res) => {
    try {

        const groups = await Group.findAll({})

		res.status(200).json(groups);

    }
    catch (error) {
        next(error);
    }
}

exports.getGroupByMember = async (req, res) => {
    try {
        const member = await Member.findById(req.user.id);

        const groups = await MemberGroup.findAll({
            createdBy : member
        })

		res.status(200).json(groups);

    }
    catch (error) {
        next(error);
    }
}

exports.getMemberGroup = async (req, res) => {
    const group = await Group.findById(req.body._id);
    try {
        const groupeMember = await Group.findOne({
            groupid : group
        })

        let allMember = []

        allMember = await MembreGroup.findAll({
            groupid : groupeMember.groupid,
			include : [{
				model : Member,
				as : 'M',
			}]
		})

		res.status(200).json(allMember);

    }
    catch (error) {
        next(error);
    }
}