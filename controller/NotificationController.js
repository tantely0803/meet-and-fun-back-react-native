const Notification = require ('../models/Notification.js');

exports.getNotification = async (req, res) => {
    try {
        const notifications  = await Notification.findAll({ memberid : req.user.id });

        res.status(200).json(notifications);
    }

    catch (error) {
        next(error);
    }
}

exports.getNbNotificationNotView = async (req, res) => {
    try {
        const numberNotification  = await Notification.count({ 
            memberid : req.user.id,
            isSeen : false,
        });

        res.status(200).json(numberNotification);
    }

    catch (error) {
        next(error);
    }
}

exports.updateNotification = async (req, res) => {
    const nid = req.body._id;
    try {
        const notification = await Notification.findOne({ _id: nid });

        if (!notification) {
            return next(new ErrorResponse("Branch cannot be updated", 404));
        }

        notification.isSeen = true;

        const updatedNotification = await notification.save();

        res.status(200).json(updatedNotification);
    }
    catch (error) {
        next(error);
    }
}