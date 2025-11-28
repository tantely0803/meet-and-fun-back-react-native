const Post = require ('../models/Post.js');
const Member = require ('../models/Member.js');
const LikePost = require ('../models/LikePost.js');

exports.addPost = async (req, res) => {
    try {
        const user = await Member.findById(req.user.id);

        const newPost = new Post();
        newPost.type = req.body.type
        
        const savedbien = await newbien.save();
        res.status(200).json(savedbien);
    }

    catch (error) {
        next(error);
    }
}

exports.getPostHomePage = async (req, res, next) => {
    try {
        const member = await Member.findById(req.user.id);
        const postResult = await Post.findAll({
            memberid : member , 
            include : [
                {
                    model : Member,
                    as : 'U',
                    required : true
                },
                {
                    model : LikePost,
                    as : 'L',
                    required : true
                }
            ],
            //where : {
            //    type : "Public"
            //}
        })
        res.status(200).json(postResult);
    }
    catch (error) {
        next(error);
    }
}

exports.getPostReadMemberEvent = async (req, res, next) => {
    try {
        const member = await Member.findById(req.body.id);
        const postResult = await Post.findAll({
            memberid : member, 
            include : [
                {
                    model : Member,
                    as : 'U',
                    required : true
                },
                {
                    model : LikePost,
                    as : 'L',
                    required : true
                }
            ],
            where : {
                type : "Public"
            }
        })
        res.status(200).json(postResult);
    }
    catch (error) {
        next(error);
    }
}

exports.updateToogleLikePost = async (req, res) => {
    const mid = req.body.idMember;
    const pid = req.body.idPost;
    try {
        const member = await Member.findOne({ _id: mid });
        const post = await Post.findOne({ _id: pid });
        const likepost = await LikePost.findOne({ 
            memberid : member,
            postid : post
         });
         let toogleLikePost

         if (!likepost) {
            toogleLikePost = new LikePost();
            likepost.memberid = member
            likepost.postid = post
         }

         else {
            toogleLikePost =  await likepost.remove();
         }

         res.status(202).json(toogleLikePost);
    }
    catch (error) {
        next(error);
    }    
}