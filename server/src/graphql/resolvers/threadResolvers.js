import Thread from '../../models/Thread.js';
import User from '../../models/User.js';

export const threadResolvers = {
  Query: {
    threads: async () => {
      return await Thread.find().sort({ createdAt: -1 });
    },

    thread: async (_, { id }) => {
      return await Thread.findById(id);
    },

    userThreads: async (_, { userId }) => {
      return await Thread.find({ author: userId }).sort({ createdAt: -1 });
    },

    feed: async (_, __, { user }) => {
      if (!user) throw new Error('Not authenticated');
      
      const currentUser = await User.findById(user.id);
      const followingIds = currentUser.following;
      
      return await Thread.find({
        $or: [
          { author: { $in: [...followingIds, user.id] } }
        ]
      }).sort({ createdAt: -1 });
    }
  },

  Mutation: {
    createThread: async (_, { content }, { user }) => {
      if (!user) throw new Error('Not authenticated');
      
      const thread = new Thread({
        content,
        author: user.id,
        likes: [],
        retweets: [],
        replies: []
      });
      
      await thread.save();
      return thread;
    },

    updateThread: async (_, { id, content }, { user }) => {
      if (!user) throw new Error('Not authenticated');
      
      const thread = await Thread.findById(id);
      if (!thread) throw new Error('Thread not found');
      
      if (thread.author.toString() !== user.id) {
        throw new Error('Not authorized');
      }
      
      thread.content = content;
      await thread.save();
      
      return thread;
    },

    deleteThread: async (_, { id }, { user }) => {
      if (!user) throw new Error('Not authenticated');
      
      const thread = await Thread.findById(id);
      if (!thread) throw new Error('Thread not found');
      
      if (thread.author.toString() !== user.id) {
        throw new Error('Not authorized');
      }
      
      await Thread.findByIdAndDelete(id);
      return true;
    },

    likeThread: async (_, { threadId }, { user }) => {
      if (!user) throw new Error('Not authenticated');
      
      const thread = await Thread.findById(threadId);
      if (!thread) throw new Error('Thread not found');
      
      if (!thread.likes.includes(user.id)) {
        thread.likes.push(user.id);
        await thread.save();
      }
      
      return thread;
    },

    unlikeThread: async (_, { threadId }, { user }) => {
      if (!user) throw new Error('Not authenticated');
      
      const thread = await Thread.findById(threadId);
      if (!thread) throw new Error('Thread not found');
      
      thread.likes = thread.likes.filter(id => id.toString() !== user.id);
      await thread.save();
      
      return thread;
    },

    retweetThread: async (_, { threadId }, { user }) => {
      if (!user) throw new Error('Not authenticated');
      
      const originalThread = await Thread.findById(threadId);
      if (!originalThread) throw new Error('Thread not found');
      
      if (!originalThread.retweets.includes(user.id)) {
        originalThread.retweets.push(user.id);
        await originalThread.save();
      }
      
      const retweet = new Thread({
        content: originalThread.content,
        author: user.id,
        isRetweet: true,
        originalThread: threadId
      });
      
      await retweet.save();
      return retweet;
    },

    unretweetThread: async (_, { threadId }, { user }) => {
      if (!user) throw new Error('Not authenticated');
      
      const originalThread = await Thread.findById(threadId);
      if (!originalThread) throw new Error('Thread not found');
      
      originalThread.retweets = originalThread.retweets.filter(id => id.toString() !== user.id);
      await originalThread.save();
      
      await Thread.deleteMany({
        author: user.id,
        isRetweet: true,
        originalThread: threadId
      });
      
      return true;
    }
  },

  Thread: {
    author: async (parent) => {
      return await User.findById(parent.author);
    },
    likes: async (parent) => {
      return await User.find({ _id: { $in: parent.likes } });
    },
    retweets: async (parent) => {
      return await User.find({ _id: { $in: parent.retweets } });
    },
    originalThread: async (parent) => {
      if (parent.originalThread) {
        return await Thread.findById(parent.originalThread);
      }
      return null;
    },
    likesCount: (parent) => parent.likes.length,
    retweetsCount: (parent) => parent.retweets.length,
    repliesCount: (parent) => parent.replies.length
  }
};