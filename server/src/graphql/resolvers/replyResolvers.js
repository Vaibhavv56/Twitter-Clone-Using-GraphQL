// import Reply from '../../models/Reply.js';
// import Thread from '../../models/Thread.js';
// import User from '../../models/User.js';

// export const replyResolvers = {
//   Mutation: {
//     createReply: async (_, { threadId, content }, { user }) => {
//       if (!user) throw new Error('Not authenticated');
      
//       const thread = await Thread.findById(threadId);
//       if (!thread) throw new Error('Thread not found');
      
//       const reply = new Reply({
//         content,
//         author: user.id,
//         thread: threadId
//       });
      
//       await reply.save();
      
//       thread.replies.push(reply.id);
//       await thread.save();
      
//       return reply;
//     },

//     likeReply: async (_, { replyId }, { user }) => {
//       if (!user) throw new Error('Not authenticated');
      
//       const reply = await Reply.findById(replyId);
//       if (!reply) throw new Error('Reply not found');
      
//       if (!reply.likes.includes(user.id)) {
//         reply.likes.push(user.id);
//         await reply.save();
//       }
      
//       return reply;
//     },

//     unlikeReply: async (_, { replyId }, { user }) => {
//       if (!user) throw new Error('Not authenticated');
      
//       const reply = await Reply.findById(replyId);
//       if (!reply) throw new Error('Reply not found');
      
//       reply.likes = reply.likes.filter(id => id.toString() !== user.id);
//       await reply.save();
      
//       return reply;
//     }
//   },

//   Reply: {
//     author: async (parent) => {
//       return await User.findById(parent.author);
//     },
//     thread: async (parent) => {
//       return await Thread.findById(parent.thread);
//     },
//     likes: async (parent) => {
//       return await User.find({ _id: { $in: parent.likes } });
//     },
//     likesCount: (parent) => parent.likes.length
//   },

//   Thread: {
//     replies: async (parent) => {
//       return await Reply.find({ _id: { $in: parent.replies } }).sort({ createdAt: 1 });
//     }
//   }
// };

















import Reply from '../../models/Reply.js';
import Thread from '../../models/Thread.js';
import User from '../../models/User.js';

export const replyResolvers = {
  Mutation: {
    createReply: async (_, { threadId, content, media }, { user }) => {
      if (!user) throw new Error('Not authenticated');
      
      const thread = await Thread.findById(threadId);
      if (!thread) throw new Error('Thread not found');
      
      const reply = new Reply({
        content,
        author: user.id,
        thread: threadId,
        media: media || []
      });
      
      await reply.save();
      
      thread.replies.push(reply.id);
      await thread.save();
      
      return reply;
    },

    likeReply: async (_, { replyId }, { user }) => {
      if (!user) throw new Error('Not authenticated');
      
      const reply = await Reply.findById(replyId);
      if (!reply) throw new Error('Reply not found');
      
      if (!reply.likes.includes(user.id)) {
        reply.likes.push(user.id);
        await reply.save();
      }
      
      return reply;
    },

    unlikeReply: async (_, { replyId }, { user }) => {
      if (!user) throw new Error('Not authenticated');
      
      const reply = await Reply.findById(replyId);
      if (!reply) throw new Error('Reply not found');
      
      reply.likes = reply.likes.filter(id => id.toString() !== user.id);
      await reply.save();
      
      return reply;
    }
  },

  Reply: {
    author: async (parent) => {
      return await User.findById(parent.author);
    },
    thread: async (parent) => {
      return await Thread.findById(parent.thread);
    },
    likes: async (parent) => {
      return await User.find({ _id: { $in: parent.likes } });
    },
    likesCount: (parent) => parent.likes.length,
    isLiked: async (parent, _, { user }) => {
      if (!user) return false;
      return parent.likes.some(id => id.toString() === user.id);
    }
  },

  Thread: {
    replies: async (parent) => {
      return await Reply.find({ _id: { $in: parent.replies } }).sort({ createdAt: 1 });
    }
  }
};