// import { useQuery, useMutation } from '@apollo/client';
// import { useNavigate } from 'react-router-dom';
// import { GET_TRENDING_HASHTAGS, GET_SUGGESTED_USERS } from '../../graphql/queries';
// import { FOLLOW_USER } from '../../graphql/mutations';

// export default function Sidebar() {
//   const navigate = useNavigate();
//   const { data: hashtagsData } = useQuery(GET_TRENDING_HASHTAGS);
//   const { data: usersData } = useQuery(GET_SUGGESTED_USERS);

//   const [followUser] = useMutation(FOLLOW_USER, {
//     refetchQueries: [{ query: GET_SUGGESTED_USERS }]
//   });

//   const handleFollow = (userId) => {
//     followUser({ variables: { userId } });
//   };

//   return (
//     <div style={{
//       width: '350px',
//       padding: '16px',
//       position: 'sticky',
//       top: '65px',
//       height: 'calc(100vh - 65px)',
//       overflowY: 'auto'
//     }}>
//       {/* Trending Hashtags */}
//       {hashtagsData?.trendingHashtags && hashtagsData.trendingHashtags.length > 0 && (
//         <div style={{
//           backgroundColor: '#f7f9fa',
//           borderRadius: '16px',
//           padding: '16px',
//           marginBottom: '16px'
//         }}>
//           <h2 style={{ fontSize: '20px', fontWeight: 'bold', marginBottom: '16px' }}>
//             Trends for you
//           </h2>
//           {hashtagsData.trendingHashtags.map((tag, index) => (
//             <div
//               key={index}
//               style={{
//                 padding: '12px 0',
//                 borderBottom: index < hashtagsData.trendingHashtags.length - 1 ? '1px solid #e1e8ed' : 'none',
//                 cursor: 'pointer'
//               }}
//               onClick={() => navigate(`/search?q=${encodeURIComponent('#' + tag)}`)}
//             >
//               <div style={{ fontSize: '13px', color: '#657786' }}>Trending</div>
//               <div style={{ fontWeight: 'bold', color: '#14171a' }}>#{tag}</div>
//             </div>
//           ))}
//         </div>
//       )}

//       {/* Who to Follow */}
//       {usersData?.suggestedUsers && usersData.suggestedUsers.length > 0 && (
//         <div style={{
//           backgroundColor: '#f7f9fa',
//           borderRadius: '16px',
//           padding: '16px'
//         }}>
//           <h2 style={{ fontSize: '20px', fontWeight: 'bold', marginBottom: '16px' }}>
//             Who to follow
//           </h2>
//           {usersData.suggestedUsers.map((user, index) => (
//             <div
//               key={user.id}
//               style={{
//                 display: 'flex',
//                 justifyContent: 'space-between',
//                 alignItems: 'center',
//                 padding: '12px 0',
//                 borderBottom: index < usersData.suggestedUsers.length - 1 ? '1px solid #e1e8ed' : 'none'
//               }}
//             >
//               <div 
//                 style={{ display: 'flex', gap: '12px', alignItems: 'center', flex: 1, cursor: 'pointer' }}
//                 onClick={() => navigate(`/profile/${user.username}`)}
//               >
//                 <img
//                   src={user.avatar}
//                   alt={user.displayName}
//                   style={{ width: '48px', height: '48px', borderRadius: '50%' }}
//                 />
//                 <div style={{ flex: 1, minWidth: 0 }}>
//                   <div style={{ fontWeight: 'bold', color: '#14171a', display: 'flex', alignItems: 'center', gap: '4px' }}>
//                     {user.displayName}
//                     {user.verified && <span style={{ color: '#1da1f2' }}>✓</span>}
//                   </div>
//                   <div style={{ color: '#657786', fontSize: '14px' }}>@{user.username}</div>
//                   {user.bio && (
//                     <div style={{ 
//                       color: '#657786', 
//                       fontSize: '14px',
//                       overflow: 'hidden',
//                       textOverflow: 'ellipsis',
//                       whiteSpace: 'nowrap'
//                     }}>
//                       {user.bio}
//                     </div>
//                   )}
//                 </div>
//               </div>
//               <button
//                 onClick={() => handleFollow(user.id)}
//                 style={{
//                   padding: '6px 16px',
//                   backgroundColor: '#14171a',
//                   color: 'white',
//                   border: 'none',
//                   borderRadius: '20px',
//                   fontWeight: 'bold',
//                   cursor: 'pointer',
//                   fontSize: '14px'
//                 }}
//               >
//                 Follow
//               </button>
//             </div>
//           ))}
//         </div>
//       )}
//     </div>
//   );
// }













import { useQuery, useMutation } from '@apollo/client';
import { useNavigate } from 'react-router-dom';
import { GET_TRENDING_HASHTAGS, GET_SUGGESTED_USERS } from '../../graphql/queries';
import { FOLLOW_USER } from '../../graphql/mutations';

export default function Sidebar() {
  const navigate = useNavigate();
  const { data: hashtagsData } = useQuery(GET_TRENDING_HASHTAGS);
  const { data: usersData } = useQuery(GET_SUGGESTED_USERS);

  const [followUser] = useMutation(FOLLOW_USER, {
    refetchQueries: [{ query: GET_SUGGESTED_USERS }]
  });

  const handleFollow = (userId, e) => {
    e.stopPropagation();
    followUser({ variables: { userId } });
  };

  return (
    <div style={{
      width: '350px',
      padding: '16px',
      position: 'sticky',
      top: '77px',
      height: 'calc(100vh - 77px)',
      overflowY: 'auto',
      overflowX: 'hidden'
    }}>
      {/* Trending Hashtags */}
      {hashtagsData?.trendingHashtags && hashtagsData.trendingHashtags.length > 0 && (
        <div style={{
          backgroundColor: '#f7f9fa',
          borderRadius: '16px',
          marginBottom: '16px',
          overflow: 'hidden'
        }}>
          <div style={{ padding: '16px 16px 12px' }}>
            <h2 style={{ 
              fontSize: '20px', 
              fontWeight: 'bold', 
              margin: 0,
              color: '#14171a'
            }}>
              Trends for you
            </h2>
          </div>
          {hashtagsData.trendingHashtags.map((tag, index) => (
            <div
              key={index}
              style={{
                padding: '12px 16px',
                cursor: 'pointer',
                transition: 'background-color 0.2s'
              }}
              onClick={() => navigate(`/search?q=${encodeURIComponent('#' + tag)}`)}
              onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#e8f5fe'}
              onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
            >
              <div style={{ fontSize: '13px', color: '#657786', marginBottom: '2px' }}>
                Trending
              </div>
              <div style={{ fontWeight: 'bold', color: '#14171a', fontSize: '15px' }}>
                #{tag}
              </div>
            </div>
          ))}
          <div style={{
            padding: '16px',
            color: '#1da1f2',
            fontSize: '15px',
            cursor: 'pointer',
            transition: 'background-color 0.2s'
          }}
          onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#e8f5fe'}
          onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
          >
            Show more
          </div>
        </div>
      )}

      {/* Who to Follow */}
      {usersData?.suggestedUsers && usersData.suggestedUsers.length > 0 && (
        <div style={{
          backgroundColor: '#f7f9fa',
          borderRadius: '16px',
          overflow: 'hidden'
        }}>
          <div style={{ padding: '16px 16px 12px' }}>
            <h2 style={{ 
              fontSize: '20px', 
              fontWeight: 'bold', 
              margin: 0,
              color: '#14171a'
            }}>
              Who to follow
            </h2>
          </div>
          {usersData.suggestedUsers.map((user, index) => (
            <div
              key={user.id}
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                padding: '12px 16px',
                transition: 'background-color 0.2s',
                cursor: 'pointer'
              }}
              onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#e8f5fe'}
              onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
              onClick={() => navigate(`/profile/${user.username}`)}
            >
              <div style={{ display: 'flex', gap: '12px', alignItems: 'center', flex: 1, minWidth: 0 }}>
                <img
                  src={user.avatar}
                  alt={user.displayName}
                  style={{ 
                    width: '48px', 
                    height: '48px', 
                    borderRadius: '50%',
                    flexShrink: 0
                  }}
                />
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ 
                    fontWeight: 'bold', 
                    color: '#14171a',
                    fontSize: '15px',
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                    whiteSpace: 'nowrap'
                  }}>
                    {user.displayName}
                    {user.verified && <span style={{ color: '#1da1f2', marginLeft: '4px' }}>✓</span>}
                  </div>
                  <div style={{ 
                    color: '#657786', 
                    fontSize: '14px',
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                    whiteSpace: 'nowrap'
                  }}>
                    @{user.username}
                  </div>
                </div>
              </div>
              <button
                onClick={(e) => handleFollow(user.id, e)}
                style={{
                  padding: '6px 16px',
                  backgroundColor: '#14171a',
                  color: 'white',
                  border: 'none',
                  borderRadius: '20px',
                  fontWeight: 'bold',
                  cursor: 'pointer',
                  fontSize: '14px',
                  transition: 'background-color 0.2s',
                  flexShrink: 0,
                  marginLeft: '12px'
                }}
                onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#272c30'}
                onMouseLeave={(e) => e.currentTarget.style.backgroundColor = '#14171a'}
              >
                Follow
              </button>
            </div>
          ))}
          <div style={{
            padding: '16px',
            color: '#1da1f2',
            fontSize: '15px',
            cursor: 'pointer',
            transition: 'background-color 0.2s'
          }}
          onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#e8f5fe'}
          onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
          >
            Show more
          </div>
        </div>
      )}

      {/* Footer */}
      <div style={{
        padding: '16px',
        fontSize: '13px',
        color: '#657786',
        display: 'flex',
        flexWrap: 'wrap',
        gap: '12px'
      }}>
        <span style={{ cursor: 'pointer' }}>Terms of Service</span>
        <span>·</span>
        <span style={{ cursor: 'pointer' }}>Privacy Policy</span>
        <span>·</span>
        <span style={{ cursor: 'pointer' }}>Cookie Policy</span>
        <div style={{ width: '100%', marginTop: '8px' }}>
          © 2025 Twitter Clone
        </div>
      </div>
    </div>
  );
}