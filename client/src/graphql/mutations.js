// import { gql } from '@apollo/client';

// export const SIGNUP = gql`
//   mutation Signup($username: String!, $email: String!, $password: String!, $displayName: String!) {
//     signup(username: $username, email: $email, password: $password, displayName: $displayName) {
//       token
//       user {
//         id
//         username
//         email
//         displayName
//       }
//     }
//   }
// `;

// export const LOGIN = gql`
//   mutation Login($email: String!, $password: String!) {
//     login(email: $email, password: $password) {
//       token
//       user {
//         id
//         username
//         email
//         displayName
//       }
//     }
//   }
// `;

// export const CREATE_THREAD = gql`
//   mutation CreateThread($content: String!) {
//     createThread(content: $content) {
//       id
//       content
//       createdAt
//       author {
//         id
//         username
//         displayName
//         avatar
//       }
//     }
//   }
// `;

// export const UPDATE_THREAD = gql`
//   mutation UpdateThread($id: ID!, $content: String!) {
//     updateThread(id: $id, content: $content) {
//       id
//       content
//       updatedAt
//     }
//   }
// `;

// export const DELETE_THREAD = gql`
//   mutation DeleteThread($id: ID!) {
//     deleteThread(id: $id)
//   }
// `;

// export const LIKE_THREAD = gql`
//   mutation LikeThread($threadId: ID!) {
//     likeThread(threadId: $threadId) {
//       id
//       likesCount
//     }
//   }
// `;

// export const UNLIKE_THREAD = gql`
//   mutation UnlikeThread($threadId: ID!) {
//     unlikeThread(threadId: $threadId) {
//       id
//       likesCount
//     }
//   }
// `;

// export const RETWEET_THREAD = gql`
//   mutation RetweetThread($threadId: ID!) {
//     retweetThread(threadId: $threadId) {
//       id
//       retweetsCount
//     }
//   }
// `;

// export const UNRETWEET_THREAD = gql`
//   mutation UnretweetThread($threadId: ID!) {
//     unretweetThread(threadId: $threadId)
//   }
// `;

// export const CREATE_REPLY = gql`
//   mutation CreateReply($threadId: ID!, $content: String!) {
//     createReply(threadId: $threadId, content: $content) {
//       id
//       content
//       createdAt
//       author {
//         id
//         username
//         displayName
//         avatar
//       }
//     }
//   }
// `;

// export const LIKE_REPLY = gql`
//   mutation LikeReply($replyId: ID!) {
//     likeReply(replyId: $replyId) {
//       id
//       likesCount
//     }
//   }
// `;

// export const UNLIKE_REPLY = gql`
//   mutation UnlikeReply($replyId: ID!) {
//     unlikeReply(replyId: $replyId) {
//       id
//       likesCount
//     }
//   }
// `;











import { gql } from '@apollo/client';

export const SIGNUP = gql`
  mutation Signup($username: String!, $email: String!, $password: String!, $displayName: String!) {
    signup(username: $username, email: $email, password: $password, displayName: $displayName) {
      token
      user {
        id
        username
        email
        displayName
      }
    }
  }
`;

export const LOGIN = gql`
  mutation Login($email: String!, $password: String!) {
    login(email: $email, password: $password) {
      token
      user {
        id
        username
        email
        displayName
      }
    }
  }
`;

export const UPDATE_PROFILE = gql`
  mutation UpdateProfile($displayName: String, $bio: String, $location: String, $website: String, $avatar: String, $coverPhoto: String) {
    updateProfile(displayName: $displayName, bio: $bio, location: $location, website: $website, avatar: $avatar, coverPhoto: $coverPhoto) {
      id
      username
      displayName
      bio
      location
      website
      avatar
      coverPhoto
    }
  }
`;

export const CREATE_THREAD = gql`
  mutation CreateThread($content: String!, $media: [MediaInput]) {
    createThread(content: $content, media: $media) {
      id
      content
      createdAt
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
      }
    }
  }
`;

export const UPDATE_THREAD = gql`
  mutation UpdateThread($id: ID!, $content: String!) {
    updateThread(id: $id, content: $content) {
      id
      content
      updatedAt
    }
  }
`;

export const DELETE_THREAD = gql`
  mutation DeleteThread($id: ID!) {
    deleteThread(id: $id)
  }
`;

export const LIKE_THREAD = gql`
  mutation LikeThread($threadId: ID!) {
    likeThread(threadId: $threadId) {
      id
      likesCount
      isLiked
    }
  }
`;

export const UNLIKE_THREAD = gql`
  mutation UnlikeThread($threadId: ID!) {
    unlikeThread(threadId: $threadId) {
      id
      likesCount
      isLiked
    }
  }
`;

export const RETWEET_THREAD = gql`
  mutation RetweetThread($threadId: ID!) {
    retweetThread(threadId: $threadId) {
      id
      retweetsCount
      isRetweeted
    }
  }
`;

export const UNRETWEET_THREAD = gql`
  mutation UnretweetThread($threadId: ID!) {
    unretweetThread(threadId: $threadId)
  }
`;

export const CREATE_REPLY = gql`
  mutation CreateReply($threadId: ID!, $content: String!, $media: [MediaInput]) {
    createReply(threadId: $threadId, content: $content, media: $media) {
      id
      content
      createdAt
      media {
        type
        url
      }
      author {
        id
        username
        displayName
        avatar
      }
    }
  }
`;

export const LIKE_REPLY = gql`
  mutation LikeReply($replyId: ID!) {
    likeReply(replyId: $replyId) {
      id
      likesCount
      isLiked
    }
  }
`;

export const UNLIKE_REPLY = gql`
  mutation UnlikeReply($replyId: ID!) {
    unlikeReply(replyId: $replyId) {
      id
      likesCount
      isLiked
    }
  }
`;

export const FOLLOW_USER = gql`
  mutation FollowUser($userId: ID!) {
    followUser(userId: $userId) {
      id
      followersCount
      isFollowing
    }
  }
`;

export const UNFOLLOW_USER = gql`
  mutation UnfollowUser($userId: ID!) {
    unfollowUser(userId: $userId) {
      id
      followersCount
      isFollowing
    }
  }
`;