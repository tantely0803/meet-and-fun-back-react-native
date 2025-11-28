const express = require ('express');
const dotenv = require ('dotenv');
const cookieParser = require ('cookie-parser');
const cors = require ('cors');
const db = require ('./config/Database.js')

//
const Conversation = require ('./models/Conversation.js');
const Messages = require ('./models/Messages.js');


// Router
const UserRouter = require ('./routes/userRouter.js');
const conversationRouter = require ('./routes/conversationRouter.js');
const messagesRouter = require ('./routes/messagesRouter.js');

const groupRouter = require ('./routes/groupRouter.js');
const eventRouter = require ('./routes/eventRouter.js');
const authRouter = require ('./routes/authRouter.js');
const postRouter = require ('./routes/postRouter.js');
const notificationRouter = require ('./routes/notificationRouter.js');
const bannerRouter = require ('./routes/bannerRouter.js');

dotenv.config();
const app = express();

/*Conversation.hasMany(Messages, {
    foreignKey: 'conversationId',
    as: 'messages'
})*/


app.use(cors({ credentials: true, origin: 'http://localhost:3000' }));
app.use(cookieParser());
app.use(express.json({ limit: '150mb' }));

app.use("/api/users/", UserRouter);
app.use("/api/conversation/", conversationRouter);
app.use("/api/messages/", messagesRouter);

app.use("/api/auth/", authRouter);
app.use("/api/event/", eventRouter);
app.use("/api/banner/", bannerRouter);
app.use("/api/post/", postRouter);
app.use("/api/notification/", notificationRouter);
app.use("/api/group/", groupRouter);

app.get('/', (req, res) => res.json({ msg: 'Welcome to meet and fun.....' })   );

//orma database manageneent
(async () => {
    await db.sync({ alter: true });
})();
app.listen(5000, () => console.log('Server running at port 5000'));