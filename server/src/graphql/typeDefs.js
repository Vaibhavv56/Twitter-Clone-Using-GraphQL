// export const typeDefs = `#graphql
//   type User {
//     id: ID!
//     username: String!
//     email: String!
//     displayName: String!
//     bio: String
//     avatar: String
//     followers: [User]
//     following: [User]
//     createdAt: String!
//   }

//   type Thread {
//     id: ID!
//     content: String!
//     author: User!
//     likes: [User]
//     retweets: [User]
//     replies: [Reply]
//     isRetweet: Boolean
//     originalThread: Thread
//     createdAt: String!
//     updatedAt: String!
//     likesCount: Int!
//     retweetsCount: Int!
//     repliesCount: Int!
//   }

//   type Reply {
//     id: ID!
//     content: String!
//     author: User!
//     thread: Thread!
//     likes: [User]
//     createdAt: String!
//     likesCount: Int!
//   }

//   type AuthPayload {
//     token: String!
//     user: User!
//   }

//   type Query {
//     me: User
//     user(username: String!): User
//     threads: [Thread]
//     thread(id: ID!): Thread
//     userThreads(userId: ID!): [Thread]
//     feed: [Thread]
//   }

//   type Mutation {
//     signup(username: String!, email: String!, password: String!, displayName: String!): AuthPayload!
//     login(email: String!, password: String!): AuthPayload!
    
//     createThread(content: String!): Thread!
//     updateThread(id: ID!, content: String!): Thread!
//     deleteThread(id: ID!): Boolean!
    
//     likeThread(threadId: ID!): Thread!
//     unlikeThread(threadId: ID!): Thread!
    
//     retweetThread(threadId: ID!): Thread!
//     unretweetThread(threadId: ID!): Boolean!
    
//     createReply(threadId: ID!, content: String!): Reply!
//     likeReply(replyId: ID!): Reply!
//     unlikeReply(replyId: ID!): Reply!
    
//     followUser(userId: ID!): User!
//     unfollowUser(userId: ID!): User!
//   }
// `;














export const typeDefs = `#graphql
  type Media {
    type: String!
    url: String!
    publicId: String
  }

  type User {
    id: ID!
    username: String!
    email: String!
    displayName: String!
    bio: String
    avatar: String
    coverPhoto: String
    location: String
    website: String
    verified: Boolean
    followers: [User]
    following: [User]
    followersCount: Int!
    followingCount: Int!
    threadsCount: Int!
    isFollowing: Boolean
    createdAt: String!
  }

  type Thread {
    id: ID!
    content: String!
    author: User!
    media: [Media]
    hashtags: [String]
    mentions: [User]
    likes: [User]
    retweets: [User]
    replies: [Reply]
    isRetweet: Boolean
    originalThread: Thread
    createdAt: String!
    updatedAt: String!
    likesCount: Int!
    retweetsCount: Int!
    repliesCount: Int!
    isLiked: Boolean
    isRetweeted: Boolean
  }

  type Reply {
    id: ID!
    content: String!
    author: User!
    thread: Thread!
    media: [Media]
    likes: [User]
    createdAt: String!
    likesCount: Int!
    isLiked: Boolean
  }

  type AuthPayload {
    token: String!
    user: User!
  }

  type SearchResults {
    users: [User]
    threads: [Thread]
  }

  input MediaInput {
    type: String!
    url: String!
    publicId: String
  }

  type Query {
    me: User
    user(username: String!): User
    users(search: String): [User]
    threads: [Thread]
    thread(id: ID!): Thread
    userThreads(userId: ID!): [Thread]
    feed: [Thread]
    trendingHashtags: [String]
    searchThreads(query: String!): [Thread]
    search(query: String!): SearchResults
    suggestedUsers: [User]
  }

  type Mutation {
    signup(username: String!, email: String!, password: String!, displayName: String!): AuthPayload!
    login(email: String!, password: String!): AuthPayload!
    
    updateProfile(displayName: String, bio: String, location: String, website: String, avatar: String, coverPhoto: String): User!
    
    createThread(content: String!, media: [MediaInput]): Thread!
    updateThread(id: ID!, content: String!): Thread!
    deleteThread(id: ID!): Boolean!
    
    likeThread(threadId: ID!): Thread!
    unlikeThread(threadId: ID!): Thread!
    
    retweetThread(threadId: ID!): Thread!
    unretweetThread(threadId: ID!): Boolean!
    
    createReply(threadId: ID!, content: String!, media: [MediaInput]): Reply!
    likeReply(replyId: ID!): Reply!
    unlikeReply(replyId: ID!): Reply!
    
    followUser(userId: ID!): User!
    unfollowUser(userId: ID!): User!
  }
`;