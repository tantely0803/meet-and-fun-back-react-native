
const ErrorResponse = require ('../utiles/errorResponse.js');
const  sendEmail  = require ('../utiles/sendEmail.js')
const MembreGroup = require ('../models/MemberGroup.js');
const Member = require ('../models/Member.js');
const LikeMember = require ('../models/LikeMember.js');
const ResetPassword = require ('../models/ResetPassword.js');
const sharePhoto = require ('../models/SharePhoto.js')
const shareVideo = require ('../models/ShareVideo.js')
const Photo = require ('../models/Photo.js')
const Video = require ('../models/Video.js')

exports.loadMember = async (req, res, next) => {
    try {
		const user = await User.findById(req.user.id).select('-password');
        console.log(user);
		res.json(user);
	} catch (err) {
		console.error(err);
	}
}

// create member
exports.registerMember = async (req, res) => {

    const isActived = true 
    const { pseudo, email, password , type } = req.body

    try{
        const existingMember = await Member.findOne({ email });

        if (existingMember) {
			return next(new ErrorResponse("Member already exists, please login", 404));
		}

        let user = {
            pseudo,
            email,
            password,
            isActived,
            type,
        }
    
        const member = await Member.create(user)

        const token = newUser.getSignedToken();

        res.status(201).json({
			success: true,
			token,
			user: newUser
		});

        res.status(200).send(member)

    }

    catch(error){
        next(error)
    }

 
}

exports.registerPartener = async (req, res) => {

    const isActived = false 
    const { pseudo, email, password , type , firstname , lastName , societe , phoneNumber  } = req.body

    try{

        const existingMember = await Member.findOne({ email });

        if (existingMember) {
			return next(new ErrorResponse("Member already exists, please login", 404));
		}

        let user = {
            pseudo,
            email,
            password,
            isActived,
            type,
            firstname,
            lastName,
            societe,
            phoneNumber
        }

        const token = newUser.getSignedToken();
        
        const partener = await Member.create(user)
        
        res.status(201).json({
			success: true,
			token,
			partener: partener
		});

        res.status(200).send(member)

    }

    catch(error){
        next(error)
    }
}

// @route    POST api/auth
// @desc     Authenticate user & get token
// @access   Public
exports.login = async (req, res, next) => {
	const errors = validationResult(req);
	if (!errors.isEmpty()) {
		return next(new ErrorResponse(errors.array(), 401));
	}

	const { email, password } = req.body;

	try {
		let member = await Member.findOne({ email }).select("+password");
		if (!member) {
			return next(new ErrorResponse("Invalid credentials", 401));
		}

		const isMatch = await user.matchPasswords(password);
		if (!isMatch) {
			return next(new ErrorResponse("Invalid credentials", 401));
		}

		const token = member.getSignedToken();
		await member.save();

		// If email and password matches the DB, respond with a token for the user to log in
		res.status(200).json({
			success: true,
			token,
			member
		});

	} catch (err) {
		console.error(err.message);
		res.status(500).send(err);
	}
}

exports. checkEmail = async (req, res, next) => {

    const crypto = require('crypto')
    const moment = require('moment')
    const sendEmail = require('../utils/sendEmail')  
   
	Member
       .findOne({
              email: req.params.email 
       })
       .then(function (user) {
           if (!user) {
               
            res.json({ success: false })
              // return res.status(400).json({ errors: errors.array() })
           }
              ResetPassword
               .findOne({
                   userId: user.id
               }).then(async function (resetPassword) {
               if (resetPassword)
              {
                 await  ResetPassword.findOneAndRemove({  _id: resetPassword.id })

                console.log("deleted")
                }
                   
                token = crypto.randomBytes(4).toString('hex')
                const  salt =  await  bcrypt.genSalt(10);  
                   ResetPassword.create({
                       userId: user.id,
                       resetPasswordToken : token,
                       //resetPasswordToken: await bcrypt.hash(token, salt),
                       expire: moment.utc().add(config.tokenExpiry, 'seconds'),
                   }).then(async function (item) {
                       if (!item)
                          { return res.status(400).json({ error: "Oops problem in creating new password record" })}
                         
                           await sendEmail({
                            to:  req.params.email ,
                            subject: "Easy Renta",
                            text: `<p> Bonjour ${user.name}</p><p> Pour changer votre mot de passe Easy Renta, copier le code d'activation ci-contre: ${token}</p><p>L'équipe Easy Renta</p>`
                        });
            
                        res.json({ success: true })
                        
                   })
           }); 

           res.json({ success: true })

       })


}

exports.checkCode = async (req, res, next) => {

	Member
    .findOne({
           email: req.params.email 
    })
    .then(function (user) {
        if (!user) {
            return res.status(400).json({ error: "Aucun utilisateur trouvé avec cette adresse e-mail." })
        }

     ResetPassword
            .findOne({
                memberId: user.id
            }).then(async function (resetPassword) {
             const  salt =  await  bcrypt.genSalt(10);  

             console.log(req.params.code);
             console.log(resetPassword.resetPasswordToken);

             if( req.params.code === resetPassword.resetPasswordToken ){
                 
                res.json({ success: true })
                 
             }

             else{
                res.json({ success: false })
             }
            
        });
    })


}

exports.updatePassword = async (req, res, next) => {
    Member
       .findOne({
              email: req.params.email 
       })
       .then(function (user) {
           if (!user) {
               return res.status(400).json({ error: "Aucun utilisateur trouvé avec cette adresse e-mail." })
           }
        ResetPassword
               .findOne({
                   userId: user.id
               }).then(async function (resetPassword) {
                const  salt =  await  bcrypt.genSalt(10);  

                console.log(req.params.code);
                console.log(resetPassword.resetPasswordToken);

                
                    user.update({
                        password: await bcrypt.hash(req.params.password, salt),
                        }).then(() => {
                        resetPassword.update({
                        status: 1
                        }).
                        then( async (msg) => {
                        if(!msg)
                        throw err
                        else{

                            await sendEmail({
                                to:  req.params.email ,
                                subject: "Easy renta",
                                text: `<p> Bonjour ${user.name}</p>Votre nouveau mot de passe Easy Renta a bien été pris en compte<p>L'équipe Easy Renta</p>`
                            });
                           
                            res.json({ success: true })
                                    
                        }        
                    })
                })
           });
       })

}

exports.getMember = async (req, res, next) => {
	try {

	}
	catch (error) {
		next(error);
	}
}

exports.getMemberHomePage = async (req, res, next) => {
	try {
		const member = await Member.findById(req.user.id);
		const groupeResult  = await MembreGroup.findAll({ memberid : member.id })
		let allMember = []

		for (let i = 0; i < groupeResult.length; i++) {
			const member = await MembreGroup.findAll({
				groupid : groupeResult[0].groupid,
				include : [{
					model : Member,
					as : 'M',
				}]
			})
			allMember.push(member)
		}

		res.status(200).json(parteners)

	}

	catch (error) {
        next(error);
    }
}

exports.getPartenerHomePage = async (req, res, next) => {
	try {
		const parteners = await Member.findAll(
			{ 
			type : [ "Partener" , "Partener Gold" ] , 
			limit: 10 ,
			include : [{
				modele : LikeMember,
				as : 'L',
				required : true
			}]
		});
		res.status(200).json(parteners);
	}

	catch (error) {
        next(error);
    }
}

exports.getPartener = async (req, res, next) => {
	try {
		const parteners = await Member.findAll(
			{ 
			type : [ "Partener" , "Partener Gold" ],
			include : [{
				modele : LikeMember,
				as : 'L',
				required : true
			}]
		});

		res.status(200).json(parteners);
	}

	catch (error) {
        next(error);
    }
}


exports.getLikeMember = async (req, res, next) => {
	try {
		const likeMember = await LikeMember.findAll({
			memberid : req.user.id
		})

		res.status(200).json(likeMember);
	}
	catch (error) {
        next(error);
    }
}

exports.getReadMember = async (req, res, next) => {
	try {
		const member = await Member.findOne({
			_id : req.body.idmembre,
			include : [{
				modele : LikeMember,
				as : 'L',
				required : true
			}]
		})

		res.status(200).json(member);
	}
	catch (error) {
        next(error);
    }
}

exports.updateToogleMember = async (req, res) => {
    const mlid = req.body.memberlinkedid;
    try {
        const member = await Member.findById(req.user.id);
        const memberlinkedid = await Member.findOne({ _id: mlid });
        const likemember = await likeMember.findOne({ 
            memberid : member,
            memberlinkedid : memberlinkedid
         });
         let toogleLikeMember

         if (!likemember) {
            toogleLikeMember = new LikePost();
            likepost.memberid = member
            likepost.memberlinkedid = memberlinkedid
			await toogleLikeMember.save()
         }

         else {
            toogleLikeMember =  await likemember.remove();
         }

         res.status(202).json(toogleLikeMember);
    }
    catch (error) {
        next(error);
    }    
}

exports.updateMember = async (req, res, next) => {
    try {     

		const member = await Member.findById(req.user.id);

		if(req.body.firstname){
			member.firstname = req.body.firstname
		}

        if(req.body.lastName){
			member.lastName = req.body.lastName
		}

        if(req.body.phoneNumber){
			member.phoneNumber = req.body.phoneNumber
		}

        if(req.body.age){
			member.age = req.body.age
		}

        if(req.body.sexe){
			member.sexe = req.body.sexe
		}

        if(req.body.societe){
			member.societe = req.body.societe
		}

        if(req.body.bio){
			member.bio = req.body.bio
		}

        if(req.body.country){
			member.country = req.body.country
		}

        if(req.body.langue){
			member.langue = req.body.langue
		}

		const updateMember = await member.save()

		res.status(200).json(updateMember);

	 } 
	
	catch (error) {
        next(error);
    }

}