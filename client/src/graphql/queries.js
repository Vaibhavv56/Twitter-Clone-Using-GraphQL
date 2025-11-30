// import { gql } from '@apollo/client';

// export const GET_ME = gql`
//   query GetMe {
//     me {
//       id
//       username
//       email
//       displayName
//       bio
//       avatar
//       createdAt
//     }
//   }
// `;

// export const GET_FEED = gql`
//   query GetFeed {
//     feed {
//       id
//       content
//       createdAt
//       likesCount
//       retweetsCount
//       repliesCount
//       isRetweet
//       author {
//         id
//         username
//         displayName
//         avatar
//       }
//       originalThread {
//         id
//         author {
//           id
//           username
//           displayName
//           avatar
//         }
//       }
//     }
//   }
// `;

// export const GET_THREAD = gql`
//   query GetThread($id: ID!) {
//     thread(id: $id) {
//       id
//       content
//       createdAt
//       likesCount
//       retweetsCount
//       repliesCount
//       author {
//         id
//         username
//         displayName
//         avatar
//       }
//       replies {
//         id
//         content
//         createdAt
//         likesCount
//         author {
//           id
//           username
//           displayName
//           avatar
//         }
//       }
//     }
//   }
// `;

// export const GET_USER_THREADS = gql`
//   query GetUserThreads($userId: ID!) {
//     userThreads(userId: $userId) {
//       id
//       content
//       createdAt
//       likesCount
//       retweetsCount
//       repliesCount
//       author {
//         id
//         username
//         displayName
//         avatar
//       }
//     }
//   }
// `;

// export const GET_ALL_THREADS = gql`
//   query GetAllThreads {
//     threads {
//       id
//       content
//       createdAt
//       likesCount
//       retweetsCount
//       repliesCount
//       isRetweet
//       author {
//         id
//         username
//         displayName
//         avatar
//       }
//     }
//   }
// `;















import { gql } from '@apollo/client';

export const GET_ME = gql`
  query GetMe {
    me {
      id
      username
      email
      displayName
      bio
      avatar
      coverPhoto
      location
      website
      verified
      followersCount
      followingCount
      threadsCount
      createdAt
    }
  }
`;

export const GET_USER = gql`
  query GetUser($username: String!) {
    user(username: $username) {
      id
      username
      email
      displayName
      bio
      avatar
      coverPhoto
      location
      website
      verified
      followersCount
      followingCount
      threadsCount
      isFollowing
      createdAt
    }
  }
`;

export const GET_FEED = gql`
  query GetFeed {
    feed {
      id
      content
      createdAt
      likesCount
      retweetsCount
      repliesCount
      isRetweet
      isLiked
      isRetweeted
      media {
        type
        url
      }
      hashtags
      author {
        id
        username
        displayName
        avatar
        verified
      }
      originalThread {
        id
        author {
          id
          username
          displayName
          avatar
        }
      }
    }
  }
`;

export const GET_THREAD = gql`
  query GetThread($id: ID!) {
    thread(id: $id) {
      id
      content
      createdAt
      likesCount
      retweetsCount
      repliesCount
      isLiked
      isRetweeted
      media {
        type
        url
      }
      hashtags
      author {
        id
        username
        displayName
        avatar
        verified
      }
      replies {
        id
        content
        createdAt
        likesCount
        isLiked
        media {
          type
          url
        }
        author {
          id
          username
          displayName
          avatar
          verified
        }
      }
    }
  }
`;

export const GET_USER_THREADS = gql`
  query GetUserThreads($userId: ID!) {
    userThreads(userId: $userId) {
      id
      content
      createdAt
      likesCount
      retweetsCount
      repliesCount
      isLiked
      isRetweeted
      media {
        type
        url
      }
      hashtags
      author {
        id
        username
        displayName
        avatar
        verified
      }
    }
  }
`;

export const GET_ALL_THREADS = gql`
  query GetAllThreads {
    threads {
      id
      content
      createdAt
      likesCount
      retweetsCount
      repliesCount
      isRetweet
      isLiked
      isRetweeted
      media {
        type
        url
      }
      hashtags
      author {
        id
        username
        displayName
        avatar
        verified
      }
    }
  }
`;

export const SEARCH = gql`
  query Search($query: String!) {
    search(query: $query) {
      users {
        id
        username
        displayName
        avatar
        verified
        bio
        followersCount
      }
      threads {
        id
        content
        createdAt
        likesCount
        author {
          id
          username
          displayName
          avatar
          verified
        }
      }
    }
  }
`;

export const GET_SUGGESTED_USERS = gql`
  query GetSuggestedUsers {
    suggestedUsers {
      id
      username
      displayName
      avatar
      verified
      bio
      followersCount
    }
  }
`;

export const GET_TRENDING_HASHTAGS = gql`
  query GetTrendingHashtags {
    trendingHashtags
  }
`;