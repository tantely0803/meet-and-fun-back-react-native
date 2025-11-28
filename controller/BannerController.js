const Banner = require ('../models/Banner.js');

exports.getBanner = async (req, res) => {
    try {

        const banner = await Banner.findAll({ limit: 2 });

        res.status(200).json(banner);

    }

    catch (error) {
        next(error);
    }
}