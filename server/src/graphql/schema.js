import { makeExecutableSchema } from '@graphql-tools/schema';
import { typeDefs } from './typeDefs.js';
import { userResolvers } from './resolvers/userResolvers.js';
import { threadResolvers } from './resolvers/threadResolvers.js';
import { replyResolvers } from './resolvers/replyResolvers.js';

// Merge all resolvers
const resolvers = {
  Query: {
    ...userResolvers.Query,
    ...threadResolvers.Query
  },
  Mutation: {
    ...userResolvers.Mutation,
    ...threadResolvers.Mutation,
    ...replyResolvers.Mutation
  },
  User: userResolvers.User,
  Thread: {
    ...threadResolvers.Thread,
    ...replyResolvers.Thread
  },
  Reply: replyResolvers.Reply
};

export const schema = makeExecutableSchema({
  typeDefs,
  resolvers
});