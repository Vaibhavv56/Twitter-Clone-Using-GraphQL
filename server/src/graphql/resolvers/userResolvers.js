// import jwt from 'jsonwebtoken';
// import User from '../../models/User.js';

// export const userResolvers = {
//   Query: {
//     me: async (_, __, { user }) => {
//       if (!user) throw new Error('Not authenticated');
//       return await User.findById(user.id);
//     },
    
//     user: async (_, { username }) => {
//       return await User.findOne({ username });
//     }
//   },

//   Mutation: {
//     signup: async (_, { username, email, password, displayName }) => {
//       const existingUser = await User.findOne({ $or: [{ email }, { username }] });
//       if (existingUser) {
//         throw new Error('User already exists');
//       }

//       const user = new User({ username, email, password, displayName });
//       await user.save();

//       const token = jwt.sign({ id: user.id }, process.env.JWT_SECRET, { expiresIn: '7d' });
      
//       return { token, user };
//     },

//     login: async (_, { email, password }) => {
//       const user = await User.findOne({ email });
//       if (!user) {
//         throw new Error('Invalid credentials');
//       }

//       const isValid = await user.comparePassword(password);
//       if (!isValid) {
//         throw new Error('Invalid credentials');
//       }

//       const token = jwt.sign({ id: user.id }, process.env.JWT_SECRET, { expiresIn: '7d' });
      
//       return { token, user };
//     },

//     followUser: async (_, { userId }, { user }) => {
//       if (!user) throw new Error('Not authenticated');
      
//       const targetUser = await User.findById(userId);
//       const currentUser = await User.findById(user.id);

//       if (!targetUser) throw new Error('User not found');
//       if (userId === user.id) throw new Error('Cannot follow yourself');

//       if (!currentUser.following.includes(userId)) {
//         currentUser.following.push(userId);
//         targetUser.followers.push(user.id);
//         await currentUser.save();
//         await targetUser.save();
//       }

//       return targetUser;
//     },

//     unfollowUser: async (_, { userId }, { user }) => {
//       if (!user) throw new Error('Not authenticated');
      
//       const targetUser = await User.findById(userId);
//       const currentUser = await User.findById(user.id);

//       if (!targetUser) throw new Error('User not found');

//       currentUser.following = currentUser.following.filter(id => id.toString() !== userId);
//       targetUser.followers = targetUser.followers.filter(id => id.toString() !== user.id);
      
//       await currentUser.save();
//       await targetUser.save();

//       return targetUser;
//     }
//   },

//   User: {
//     followers: async (parent) => {
//       return await User.find({ _id: { $in: parent.followers } });
//     },
//     following: async (parent) => {
//       return await User.find({ _id: { $in: parent.following } });
//     }
//   }
// };







// import jwt from 'jsonwebtoken';
// import User from '../../models/User.js';

// export const userResolvers = {
//   Query: {
//     me: async (_, __, { user }) => {
//       if (!user) throw new Error('Not authenticated');
//       return await User.findById(user.id);
//     },
    
//     user: async (_, { username }) => {
//       return await User.findOne({ username });
//     }
//   },

//   Mutation: {
//     signup: async (_, { username, email, password, displayName }) => {
//       const existingUser = await User.findOne({ $or: [{ email }, { username }] });
//       if (existingUser) {
//         throw new Error('User already exists');
//       }

//       const user = new User({ username, email, password, displayName });
//       await user.save();

//       const token = jwt.sign({ id: user.id }, process.env.JWT_SECRET, { expiresIn: '7d' });
      
//       // Return user as plain object to ensure all fields are included
//       return { 
//         token, 
//         user: {
//           id: user.id,
//           username: user.username,
//           email: user.email,
//           displayName: user.displayName,
//           bio: user.bio || '',
//           avatar: user.avatar,
//           createdAt: user.createdAt.toISOString()
//         }
//       };
//     },

//     login: async (_, { email, password }) => {
//       const user = await User.findOne({ email });
//       if (!user) {
//         throw new Error('Invalid credentials');
//       }

//       const isValid = await user.comparePassword(password);
//       if (!isValid) {
//         throw new Error('Invalid credentials');
//       }

//       const token = jwt.sign({ id: user.id }, process.env.JWT_SECRET, { expiresIn: '7d' });
      
//       // Return user as plain object to ensure all fields are included
//       return { 
//         token, 
//         user: {
//           id: user.id,
//           username: user.username,
//           email: user.email,
//           displayName: user.displayName,
//           bio: user.bio || '',
//           avatar: user.avatar,
//           createdAt: user.createdAt.toISOString()
//         }
//       };
//     },

//     followUser: async (_, { userId }, { user }) => {
//       if (!user) throw new Error('Not authenticated');
      
//       const targetUser = await User.findById(userId);
//       const currentUser = await User.findById(user.id);

//       if (!targetUser) throw new Error('User not found');
//       if (userId === user.id) throw new Error('Cannot follow yourself');

//       if (!currentUser.following.includes(userId)) {
//         currentUser.following.push(userId);
//         targetUser.followers.push(user.id);
//         await currentUser.save();
//         await targetUser.save();
//       }

//       return targetUser;
//     },

//     unfollowUser: async (_, { userId }, { user }) => {
//       if (!user) throw new Error('Not authenticated');
      
//       const targetUser = await User.findById(userId);
//       const currentUser = await User.findById(user.id);

//       if (!targetUser) throw new Error('User not found');

//       currentUser.following = currentUser.following.filter(id => id.toString() !== userId);
//       targetUser.followers = targetUser.followers.filter(id => id.toString() !== user.id);
      
//       await currentUser.save();
//       await targetUser.save();

//       return targetUser;
//     }
//   },

//   User: {
//     followers: async (parent) => {
//       return await User.find({ _id: { $in: parent.followers } });
//     },
//     following: async (parent) => {
//       return await User.find({ _id: { $in: parent.following } });
//     }
//   }
// };
























import jwt from 'jsonwebtoken';
import User from '../../models/User.js';

export const userResolvers = {
  Query: {
    me: async (_, __, { user }) => {
      if (!user) throw new Error('Not authenticated');
      return await User.findById(user.id);
    },
    
    user: async (_, { username }) => {
      // FIXED: Case-insensitive username lookup
      return await User.findOne({
        username: { $regex: `^${username}$`, $options: "i" }
      });
    }
  },

  Mutation: {
    signup: async (_, { username, email, password, displayName }) => {
      const existingUser = await User.findOne({ 
        $or: [{ email }, { username }]
      });
      if (existingUser) {
        throw new Error('User already exists');
      }

      const user = new User({ username, email, password, displayName });
      await user.save();

      const token = jwt.sign({ id: user.id }, process.env.JWT_SECRET, { expiresIn: '7d' });
      
      return { 
        token, 
        user: {
          id: user.id,
          username: user.username,
          email: user.email,
          displayName: user.displayName,
          bio: user.bio || '',
          avatar: user.avatar,
          createdAt: user.createdAt.toISOString()
        }
      };
    },

    login: async (_, { email, password }) => {
      const user = await User.findOne({ email });
      if (!user) throw new Error('Invalid credentials');

      const isValid = await user.comparePassword(password);
      if (!isValid) throw new Error('Invalid credentials');

      const token = jwt.sign({ id: user.id }, process.env.JWT_SECRET, { expiresIn: '7d' });
      
      return { 
        token, 
        user: {
          id: user.id,
          username: user.username,
          email: user.email,
          displayName: user.displayName,
          bio: user.bio || '',
          avatar: user.avatar,
          createdAt: user.createdAt.toISOString()
        }
      };
    },

    followUser: async (_, { userId }, { user }) => {
      if (!user) throw new Error('Not authenticated');
      
      const targetUser = await User.findById(userId);
      const currentUser = await User.findById(user.id);

      if (!targetUser) throw new Error('User not found');
      if (userId === user.id) throw new Error('Cannot follow yourself');

      if (!currentUser.following.includes(userId)) {
        currentUser.following.push(userId);
        targetUser.followers.push(user.id);
        await currentUser.save();
        await targetUser.save();
      }

      return targetUser;
    },

    unfollowUser: async (_, { userId }, { user }) => {
      if (!user) throw new Error('Not authenticated');
      
      const targetUser = await User.findById(userId);
      const currentUser = await User.findById(user.id);

      if (!targetUser) throw new Error('User not found');

      currentUser.following = currentUser.following.filter(id => id.toString() !== userId);
      targetUser.followers = targetUser.followers.filter(id => id.toString() !== user.id);
      
      await currentUser.save();
      await targetUser.save();

      return targetUser;
    }
  },

  User: {
  followersCount: (parent) => parent.followers?.length || 0,
  followingCount: (parent) => parent.following?.length || 0,
  threadsCount: (parent) => parent.threads?.length || 0,
  followers: async (parent) => {
    return await User.find({ _id: { $in: parent.followers } });
  },
  following: async (parent) => {
    return await User.find({ _id: { $in: parent.following } });
  }
}

};
