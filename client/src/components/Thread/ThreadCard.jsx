// import { useMutation } from '@apollo/client';
// import { useNavigate } from 'react-router-dom';
// import { LIKE_THREAD, UNLIKE_THREAD, RETWEET_THREAD, DELETE_THREAD } from '../../graphql/mutations';
// import { GET_FEED, GET_ALL_THREADS } from '../../graphql/queries';
// import { useAuth } from '../../context/AuthContext';

// export default function ThreadCard({ thread }) {
//   const navigate = useNavigate();
//   const { user } = useAuth();
//   const isOwner = user && thread.author.id === user.id;

//   const [likeThread] = useMutation(LIKE_THREAD, {
//     refetchQueries: [{ query: GET_FEED }, { query: GET_ALL_THREADS }]
//   });

//   const [unlikeThread] = useMutation(UNLIKE_THREAD, {
//     refetchQueries: [{ query: GET_FEED }, { query: GET_ALL_THREADS }]
//   });

//   const [retweetThread] = useMutation(RETWEET_THREAD, {
//     refetchQueries: [{ query: GET_FEED }, { query: GET_ALL_THREADS }]
//   });

//   const [deleteThread] = useMutation(DELETE_THREAD, {
//     refetchQueries: [{ query: GET_FEED }, { query: GET_ALL_THREADS }]
//   });

//   const handleLike = () => {
//     likeThread({ variables: { threadId: thread.id } });
//   };

//   const handleRetweet = () => {
//     retweetThread({ variables: { threadId: thread.id } });
//   };

//   const handleDelete = () => {
//     if (window.confirm('Delete this thread?')) {
//       deleteThread({ variables: { id: thread.id } });
//     }
//   };

//   const formatDate = (dateString) => {
//     const date = new Date(parseInt(dateString));
//     return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
//   };

//   return (
//     <div style={{
//       borderBottom: '1px solid #e1e8ed',
//       padding: '16px',
//       cursor: 'pointer',
//       transition: 'background-color 0.2s',
//       backgroundColor: 'white'
//     }}
//     onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#f7f9fa'}
//     onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'white'}
//     onClick={() => navigate(`/thread/${thread.id}`)}
//     >
//       {thread.isRetweet && (
//         <div style={{ color: '#657786', fontSize: '13px', marginBottom: '8px' }}>
//           🔄 Retweeted
//         </div>
//       )}

//       <div style={{ display: 'flex', gap: '12px' }}>
//         <img
//           src={thread.author.avatar}
//           alt={thread.author.displayName}
//           style={{
//             width: '48px',
//             height: '48px',
//             borderRadius: '50%',
//             flexShrink: 0
//           }}
//         />

//         <div style={{ flex: 1, minWidth: 0 }}>
//           <div style={{ display: 'flex', gap: '8px', alignItems: 'center', marginBottom: '4px' }}>
//             <span style={{ fontWeight: 'bold', color: '#14171a' }}>
//               {thread.author.displayName}
//             </span>
//             <span style={{ color: '#657786' }}>
//               @{thread.author.username}
//             </span>
//             <span style={{ color: '#657786' }}>·</span>
//             <span style={{ color: '#657786' }}>
//               {formatDate(thread.createdAt)}
//             </span>
//           </div>

//           <div style={{ 
//             color: '#14171a', 
//             fontSize: '15px', 
//             lineHeight: '1.5',
//             marginBottom: '12px',
//             whiteSpace: 'pre-wrap',
//             wordBreak: 'break-word'
//           }}>
//             {thread.content}
//           </div>

//           <div style={{ 
//             display: 'flex', 
//             gap: '60px',
//             color: '#657786'
//           }}
//           onClick={(e) => e.stopPropagation()}
//           >
//             <button
//               style={{
//                 display: 'flex',
//                 alignItems: 'center',
//                 gap: '8px',
//                 border: 'none',
//                 background: 'none',
//                 cursor: 'pointer',
//                 color: '#657786',
//                 padding: '0'
//               }}
//               onClick={() => {}}
//             >
//               💬 {thread.repliesCount}
//             </button>

//             <button
//               style={{
//                 display: 'flex',
//                 alignItems: 'center',
//                 gap: '8px',
//                 border: 'none',
//                 background: 'none',
//                 cursor: 'pointer',
//                 color: '#657786',
//                 padding: '0'
//               }}
//               onClick={handleRetweet}
//             >
//               🔄 {thread.retweetsCount}
//             </button>

//             <button
//               style={{
//                 display: 'flex',
//                 alignItems: 'center',
//                 gap: '8px',
//                 border: 'none',
//                 background: 'none',
//                 cursor: 'pointer',
//                 color: '#657786',
//                 padding: '0'
//               }}
//               onClick={handleLike}
//             >
//               ❤️ {thread.likesCount}
//             </button>

//             {isOwner && (
//               <button
//                 style={{
//                   display: 'flex',
//                   alignItems: 'center',
//                   gap: '8px',
//                   border: 'none',
//                   background: 'none',
//                   cursor: 'pointer',
//                   color: '#e0245e',
//                   padding: '0'
//                 }}
//                 onClick={handleDelete}
//               >
//                 🗑️
//               </button>
//             )}
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }










import { useMutation } from '@apollo/client';
import { useNavigate } from 'react-router-dom';
import { LIKE_THREAD, UNLIKE_THREAD, RETWEET_THREAD, DELETE_THREAD } from '../../graphql/mutations';
import { GET_FEED, GET_ALL_THREADS } from '../../graphql/queries';
import { useAuth } from '../../context/AuthContext';

export default function ThreadCard({ thread }) {
  const navigate = useNavigate();
  const { user } = useAuth();
  const isOwner = user && thread.author.id === user.id;

  const [likeThread] = useMutation(LIKE_THREAD, {
    refetchQueries: [{ query: GET_FEED }, { query: GET_ALL_THREADS }]
  });

  const [unlikeThread] = useMutation(UNLIKE_THREAD, {
    refetchQueries: [{ query: GET_FEED }, { query: GET_ALL_THREADS }]
  });

  const [retweetThread] = useMutation(RETWEET_THREAD, {
    refetchQueries: [{ query: GET_FEED }, { query: GET_ALL_THREADS }]
  });

  const [deleteThread] = useMutation(DELETE_THREAD, {
    refetchQueries: [{ query: GET_FEED }, { query: GET_ALL_THREADS }]
  });

  const handleLikeToggle = (e) => {
    e.stopPropagation();
    if (thread.isLiked) {
      unlikeThread({ variables: { threadId: thread.id } });
    } else {
      likeThread({ variables: { threadId: thread.id } });
    }
  };

  const handleRetweet = (e) => {
    e.stopPropagation();
    retweetThread({ variables: { threadId: thread.id } });
  };

  const handleDelete = (e) => {
    e.stopPropagation();
    if (window.confirm('Delete this thread?')) {
      deleteThread({ variables: { id: thread.id } });
    }
  };

  const handleProfileClick = (e) => {
    e.stopPropagation();
    navigate(`/profile/${thread.author.username}`);
  };

  const formatDate = (dateString) => {
    const date = new Date(parseInt(dateString));
    const now = new Date();
    const diff = now - date;
    const hours = Math.floor(diff / (1000 * 60 * 60));
    
    if (hours < 1) {
      const mins = Math.floor(diff / (1000 * 60));
      return `${mins}m`;
    } else if (hours < 24) {
      return `${hours}h`;
    } else {
      return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
    }
  };

  return (
    <div style={{
      borderBottom: '1px solid #e1e8ed',
      padding: '16px',
      cursor: 'pointer',
      transition: 'background-color 0.2s',
      backgroundColor: 'white'
    }}
    onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#f7f9fa'}
    onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'white'}
    onClick={() => navigate(`/thread/${thread.id}`)}
    >
      {thread.isRetweet && (
        <div style={{ color: '#657786', fontSize: '13px', marginBottom: '8px', marginLeft: '40px' }}>
          🔄 Retweeted
        </div>
      )}

      <div style={{ display: 'flex', gap: '12px' }}>
       <img
  src={
    thread.author.avatar && thread.author.avatar.trim() !== ""
      ? thread.author.avatar
      : `https://ui-avatars.com/api/?name=${encodeURIComponent(thread.author.displayName)}&background=random&size=128`
  }
  alt={thread.author.displayName}
  onClick={handleProfileClick}
  onError={(e) => {
    e.target.onerror = null;
    e.target.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(thread.author.displayName)}&background=random&size=128`;
  }}
  style={{
    width: '48px',
    height: '48px',
    borderRadius: '50%',
    flexShrink: 0,
    cursor: 'pointer',
    objectFit: "cover"
  }}
/>



        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ display: 'flex', gap: '8px', alignItems: 'center', marginBottom: '4px' }}>
            <span 
              style={{ fontWeight: 'bold', color: '#14171a', cursor: 'pointer' }}
              onClick={handleProfileClick}
            >
              {thread.author.displayName}
            </span>
            {thread.author.verified && <span style={{ color: '#1da1f2' }}>✓</span>}
            <span style={{ color: '#657786' }} onClick={handleProfileClick}>
              @{thread.author.username}
            </span>
            <span style={{ color: '#657786' }}>·</span>
            <span style={{ color: '#657786' }}>
              {formatDate(thread.createdAt)}
            </span>
          </div>

          <div style={{ 
            color: '#14171a', 
            fontSize: '15px', 
            lineHeight: '1.5',
            marginBottom: thread.media && thread.media.length > 0 ? '12px' : '8px',
            whiteSpace: 'pre-wrap',
            wordBreak: 'break-word'
          }}>
            {thread.content}
          </div>

          {/* Media Display */}
          {thread.media && thread.media.length > 0 && (
            <div style={{
              display: 'grid',
              gridTemplateColumns: thread.media.length === 1 ? '1fr' : '1fr 1fr',
              gap: '4px',
              marginBottom: '12px',
              borderRadius: '16px',
              overflow: 'hidden'
            }}>
              {thread.media.map((media, index) => (
                <img
                  key={index}
                  src={media.url}
                  alt={`Media ${index + 1}`}
                  style={{
                    width: '100%',
                    height: thread.media.length === 1 ? 'auto' : '200px',
                    maxHeight: '500px',
                    objectFit: 'cover',
                    cursor: 'pointer'
                  }}
                  onClick={(e) => {
                    e.stopPropagation();
                    window.open(media.url, '_blank');
                  }}
                />
              ))}
            </div>
          )}

          {/* Hashtags */}
          {thread.hashtags && thread.hashtags.length > 0 && (
            <div style={{ marginBottom: '8px', display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
              {thread.hashtags.map((tag, index) => (
                <span key={index} style={{ color: '#1da1f2', cursor: 'pointer' }}>
                  #{tag}
                </span>
              ))}
            </div>
          )}

          <div style={{ 
            display: 'flex', 
            gap: '60px',
            color: '#657786'
          }}
          onClick={(e) => e.stopPropagation()}
          >
            <button
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                border: 'none',
                background: 'none',
                cursor: 'pointer',
                color: '#657786',
                padding: '0'
              }}
              onClick={() => {}}
            >
              💬 {thread.repliesCount}
            </button>

            <button
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                border: 'none',
                background: 'none',
                cursor: 'pointer',
                color: thread.isRetweeted ? '#00ba7c' : '#657786',
                padding: '0'
              }}
              onClick={handleRetweet}
            >
              🔄 {thread.retweetsCount}
            </button>

            <button
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                border: 'none',
                background: 'none',
                cursor: 'pointer',
                color: thread.isLiked ? '#e0245e' : '#657786',
                padding: '0'
              }}
              onClick={handleLikeToggle}
            >
              {thread.isLiked ? '❤️' : '🤍'} {thread.likesCount}
            </button>

            {isOwner && (
              <button
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  border: 'none',
                  background: 'none',
                  cursor: 'pointer',
                  color: '#e0245e',
                  padding: '0'
                }}
                onClick={handleDelete}
              >
                🗑️
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
