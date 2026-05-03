import { commentmodel } from "./comments.model.js";
import { postmodel } from "./post.model.js";
import { usermodel } from "./users.model.js";


// between user and posts
usermodel.hasMany(postmodel, {
  foreignKey: 'userId',
});
postmodel.belongsTo(usermodel );




// between user and comments
usermodel.hasMany(commentmodel, {
  foreignKey: 'userId',
});
commentmodel.belongsTo(usermodel );



// between posts and comments
postmodel.hasMany(commentmodel, {
  foreignKey: 'postId',
});
commentmodel.belongsTo(postmodel );
