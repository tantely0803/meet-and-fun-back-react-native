const Event = require ('../models/Event.js');
const LikeEvent = require ('../models/LikeEvent.js');

exports.createEvent = async (req, res) => {
    try {
        const user = await Member.findById(req.user.id);

        const newEvent = new Event();
        newEvent.createdBy = user
        
        const savedNewEvent = await newEvent.save();
        res.status(200).json(savedNewEvent);
    }

    catch (error) {
        next(error);
    }
}

exports.getEvent = async (req, res) => {
    try {
        const events  = await Event.findAll({ 
            createdBy : req.user.id ,
            include : {
                model : Group,
            } 
        });
        res.status(200).json(events);
    }

    catch (error) {
        next(error);
    }
}