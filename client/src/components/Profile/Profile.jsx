// import { useState } from 'react';
// import { useParams, useNavigate } from 'react-router-dom';
// import { useQuery, useMutation } from '@apollo/client';
// import { GET_USER, GET_USER_THREADS } from '../../graphql/queries';
// import { FOLLOW_USER, UNFOLLOW_USER } from '../../graphql/mutations';
// import { useAuth } from '../../context/AuthContext';
// import ThreadCard from '../Thread/ThreadCard';
// import EditProfile from './EditProfile';

// export default function Profile() {
//   const { username } = useParams();
//   const navigate = useNavigate();
//   const { user: currentUser } = useAuth();
//   const [showEditModal, setShowEditModal] = useState(false);

//   const { data: userData, loading: userLoading } = useQuery(GET_USER, {
//     variables: { username }
//   });

//   const { data: threadsData, loading: threadsLoading } = useQuery(GET_USER_THREADS, {
//     variables: { userId: userData?.user?.id },
//     skip: !userData?.user?.id
//   });

//   const [followUser] = useMutation(FOLLOW_USER, {
//     refetchQueries: [{ query: GET_USER, variables: { username } }]
//   });

//   const [unfollowUser] = useMutation(UNFOLLOW_USER, {
//     refetchQueries: [{ query: GET_USER, variables: { username } }]
//   });

//   if (userLoading) return <div style={{ padding: '20px', textAlign: 'center' }}>Loading...</div>;
//   if (!userData?.user) return <div style={{ padding: '20px' }}>User not found</div>;

//   const user = userData.user;
//   const isOwnProfile = currentUser?.username === username;

//   const handleFollowToggle = () => {
//     if (user.isFollowing) {
//       unfollowUser({ variables: { userId: user.id } });
//     } else {
//       followUser({ variables: { userId: user.id } });
//     }
//   };

//   const formatDate = (dateString) => {
//     const date = new Date(parseInt(dateString));
//     return date.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
//   };

//   return (
//     <div style={{ maxWidth: '600px', margin: '0 auto', backgroundColor: 'white' }}>
//       {/* Header */}
//       <div style={{
//         padding: '16px',
//         borderBottom: '1px solid #e1e8ed',
//         display: 'flex',
//         alignItems: 'center',
//         gap: '20px',
//         position: 'sticky',
//         top: '65px',
//         backgroundColor: 'white',
//         zIndex: 100
//       }}>
//         <button
//           onClick={() => navigate('/')}
//           style={{
//             border: 'none',
//             background: 'none',
//             fontSize: '20px',
//             cursor: 'pointer'
//           }}
//         >
//           ←
//         </button>
//         <div>
//           <h2 style={{ fontSize: '20px', fontWeight: 'bold', margin: 0 }}>
//             {user.displayName}
//             {user.verified && <span style={{ color: '#1da1f2', marginLeft: '4px' }}>✓</span>}
//           </h2>
//           <div style={{ fontSize: '13px', color: '#657786' }}>{user.threadsCount} posts</div>
//         </div>
//       </div>

//       {/* Cover Photo */}
//       <div style={{
//         height: '200px',
//         backgroundColor: user.coverPhoto ? 'transparent' : '#cfd9de',
//         backgroundImage: user.coverPhoto ? `url(${user.coverPhoto})` : 'none',
//         backgroundSize: 'cover',
//         backgroundPosition: 'center'
//       }} />

//       {/* Profile Info */}
//       <div style={{ padding: '16px' }}>
//         {/* Avatar and Edit/Follow Button */}
//         <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginTop: '-80px' }}>
//           <img
//             src={user.avatar}
//             alt={user.displayName}
//             style={{
//               width: '134px',
//               height: '134px',
//               borderRadius: '50%',
//               border: '4px solid white'
//             }}
//           />

//           {isOwnProfile ? (
//             <button
//               onClick={() => setShowEditModal(true)}
//               style={{
//                 padding: '10px 24px',
//                 backgroundColor: 'white',
//                 color: '#14171a',
//                 border: '1px solid #cfd9de',
//                 borderRadius: '24px',
//                 fontWeight: 'bold',
//                 cursor: 'pointer',
//                 marginTop: '90px'
//               }}
//             >
//               Edit profile
//             </button>
//           ) : (
//             <button
//               onClick={handleFollowToggle}
//               style={{
//                 padding: '10px 24px',
//                 backgroundColor: user.isFollowing ? 'white' : '#14171a',
//                 color: user.isFollowing ? '#14171a' : 'white',
//                 border: `1px solid ${user.isFollowing ? '#cfd9de' : '#14171a'}`,
//                 borderRadius: '24px',
//                 fontWeight: 'bold',
//                 cursor: 'pointer',
//                 marginTop: '90px'
//               }}
//             >
//               {user.isFollowing ? 'Following' : 'Follow'}
//             </button>
//           )}
//         </div>

//         {/* User Details */}
//         <div style={{ marginTop: '12px' }}>
//           <h2 style={{ fontSize: '20px', fontWeight: 'bold', margin: 0 }}>
//             {user.displayName}
//             {user.verified && <span style={{ color: '#1da1f2', marginLeft: '4px' }}>✓</span>}
//           </h2>
//           <div style={{ color: '#657786', marginBottom: '12px' }}>@{user.username}</div>

//           {user.bio && (
//             <div style={{ marginBottom: '12px', lineHeight: '1.5' }}>{user.bio}</div>
//           )}

//           <div style={{ display: 'flex', gap: '16px', fontSize: '14px', color: '#657786', marginBottom: '12px', flexWrap: 'wrap' }}>
//             {user.location && (
//               <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
//                 📍 {user.location}
//               </div>
//             )}
//             {user.website && (
//               <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
//                 🔗 <a href={user.website} target="_blank" rel="noopener noreferrer" style={{ color: '#1da1f2' }}>
//                   {user.website.replace(/^https?:\/\//, '')}
//                 </a>
//               </div>
//             )}
//             <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
//               📅 Joined {formatDate(user.createdAt)}
//             </div>
//           </div>

//           <div style={{ display: 'flex', gap: '20px', fontSize: '14px' }}>
//             <div>
//               <span style={{ fontWeight: 'bold', color: '#14171a' }}>{user.followingCount}</span>
//               <span style={{ color: '#657786', marginLeft: '4px' }}>Following</span>
//             </div>
//             <div>
//               <span style={{ fontWeight: 'bold', color: '#14171a' }}>{user.followersCount}</span>
//               <span style={{ color: '#657786', marginLeft: '4px' }}>Followers</span>
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* Tabs */}
//       <div style={{ borderBottom: '1px solid #e1e8ed', display: 'flex' }}>
//         <div style={{
//           flex: 1,
//           textAlign: 'center',
//           padding: '16px',
//           fontWeight: 'bold',
//           borderBottom: '4px solid #1da1f2',
//           cursor: 'pointer'
//         }}>
//           Posts
//         </div>
//       </div>

//       {/* Threads */}
//       <div>
//         {threadsLoading ? (
//           <div style={{ padding: '20px', textAlign: 'center', color: '#657786' }}>
//             Loading posts...
//           </div>
//         ) : threadsData?.userThreads && threadsData.userThreads.length > 0 ? (
//           threadsData.userThreads.map(thread => (
//             <ThreadCard key={thread.id} thread={thread} />
//           ))
//         ) : (
//           <div style={{ 
//             padding: '40px 20px', 
//             textAlign: 'center',
//             color: '#657786'
//           }}>
//             No posts yet
//           </div>
//         )}
//       </div>

//       {showEditModal && (
//         <EditProfile user={user} onClose={() => setShowEditModal(false)} />
//       )}
//     </div>
//   );
// }











import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useQuery, useMutation } from '@apollo/client';
import { GET_USER, GET_USER_THREADS, GET_ME } from '../../graphql/queries';
import { FOLLOW_USER, UNFOLLOW_USER } from '../../graphql/mutations';
import { useAuth } from '../../context/AuthContext';
import ThreadCard from '../Thread/ThreadCard';
import EditProfile from './EditProfile';

export default function Profile() {
  const { username } = useParams();
  const navigate = useNavigate();
  const { user: currentUser } = useAuth();
  const [showEditModal, setShowEditModal] = useState(false);
  const [activeTab, setActiveTab] = useState('posts');

  // Get current user data to compare
  const { data: meData } = useQuery(GET_ME, {
    skip: !currentUser
  });

  const { data: userData, loading: userLoading, error: userError } = useQuery(GET_USER, {
  variables: { username },
});


  const { data: threadsData, loading: threadsLoading } = useQuery(GET_USER_THREADS, {
    variables: { userId: userData?.user?.id },
    skip: !userData?.user?.id
  });

  const [followUser] = useMutation(FOLLOW_USER, {
    refetchQueries: [{ query: GET_USER, variables: { username } }, { query: GET_ME }]
  });

  const [unfollowUser] = useMutation(UNFOLLOW_USER, {
    refetchQueries: [{ query: GET_USER, variables: { username } }, { query: GET_ME }]
  });

  if (userLoading) {
    return (
      <div style={{ maxWidth: '600px', margin: '0 auto', backgroundColor: 'white', minHeight: '100vh' }}>
        <div style={{ padding: '60px 20px', textAlign: 'center' }}>
          <div style={{
            display: 'inline-block',
            width: '40px',
            height: '40px',
            border: '4px solid #e1e8ed',
            borderTop: '4px solid #1da1f2',
            borderRadius: '50%',
            animation: 'spin 1s linear infinite'
          }} />
          <div style={{ marginTop: '16px', color: '#657786', fontSize: '15px' }}>
            Loading profile...
          </div>
        </div>
      </div>
    );
  }

  if (userError || !userData?.user) {
    return (
      <div style={{ maxWidth: '600px', margin: '0 auto', backgroundColor: 'white', minHeight: '100vh' }}>
        <div style={{ padding: '16px', borderBottom: '1px solid #e1e8ed', display: 'flex', alignItems: 'center', gap: '20px' }}>
          <button onClick={() => navigate('/')} style={{ border: 'none', background: 'none', fontSize: '20px', cursor: 'pointer' }}>
            ←
          </button>
          <h2 style={{ fontSize: '20px', fontWeight: 'bold', margin: 0 }}>Profile</h2>
        </div>
        <div style={{ padding: '80px 40px', textAlign: 'center' }}>
          <div style={{ fontSize: '64px', marginBottom: '16px' }}>😕</div>
          <div style={{ fontSize: '31px', fontWeight: 'bold', color: '#14171a', marginBottom: '8px' }}>
            This account doesn't exist
          </div>
          <div style={{ fontSize: '15px', color: '#657786', marginBottom: '24px' }}>
            Try searching for another.
          </div>
          <button
            onClick={() => navigate('/')}
            style={{
              padding: '12px 24px',
              backgroundColor: '#1da1f2',
              color: 'white',
              border: 'none',
              borderRadius: '24px',
              fontWeight: 'bold',
              cursor: 'pointer'
            }}
          >
            Go to Home
          </button>
        </div>
      </div>
    );
  }

  const user = userData.user;
  const isOwnProfile = currentUser?.username === username;

  const handleFollowToggle = () => {
    if (user.isFollowing) {
      unfollowUser({ variables: { userId: user.id } });
    } else {
      followUser({ variables: { userId: user.id } });
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(parseInt(dateString));
    return date.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
  };

  return (
    <div style={{ maxWidth: '600px', margin: '0 auto', backgroundColor: 'white', minHeight: '100vh' }}>
      {/* Header */}
      <div style={{
        padding: '16px',
        borderBottom: '1px solid #e1e8ed',
        display: 'flex',
        alignItems: 'center',
        gap: '32px',
        position: 'sticky',
        top: '65px',
        backgroundColor: 'rgba(255, 255, 255, 0.85)',
        backdropFilter: 'blur(12px)',
        zIndex: 100
      }}>
        <button
          onClick={() => navigate('/')}
          style={{
            border: 'none',
            background: 'none',
            fontSize: '20px',
            cursor: 'pointer',
            padding: '8px',
            borderRadius: '50%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            transition: 'background-color 0.2s'
          }}
          onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#e8f5fe'}
          onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
        >
          ←
        </button>
        <div>
          <h2 style={{ fontSize: '20px', fontWeight: 'bold', margin: 0, color: '#14171a' }}>
            {user.displayName}
            {user.verified && <span style={{ color: '#1da1f2', marginLeft: '4px' }}>✓</span>}
          </h2>
          <div style={{ fontSize: '13px', color: '#657786' }}>{user.threadsCount} posts</div>
        </div>
      </div>

      {/* Cover Photo */}
      <div style={{
        height: '200px',
        backgroundColor: user.coverPhoto ? 'transparent' : '#cfd9de',
        backgroundImage: user.coverPhoto ? `url(${user.coverPhoto})` : 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        position: 'relative'
      }} />

      {/* Profile Info */}
      <div style={{ padding: '12px 16px 16px' }}>
        {/* Avatar and Edit/Follow Button */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginTop: '-80px', marginBottom: '12px' }}>
          <div style={{ position: 'relative' }}>
            <img
  src={
    user.avatar && user.avatar.trim() !== ""
      ? user.avatar
      : `https://ui-avatars.com/api/?name=${encodeURIComponent(user.displayName)}&background=random&size=256`
  }
  alt={user.displayName}
  onError={(e) => {
    e.target.onerror = null;
    e.target.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(user.displayName)}&background=random&size=256`;
  }}
  style={{
    width: '134px',
    height: '134px',
    borderRadius: '50%',
    border: '4px solid white',
    backgroundColor: 'white',
    objectFit: 'cover'
  }}
/>

          </div>

          {isOwnProfile ? (
            <button
              onClick={() => setShowEditModal(true)}
              style={{
                padding: '10px 24px',
                backgroundColor: 'white',
                color: '#14171a',
                border: '1px solid #cfd9de',
                borderRadius: '24px',
                fontWeight: 'bold',
                cursor: 'pointer',
                marginTop: '90px',
                fontSize: '15px',
                transition: 'all 0.2s'
              }}
              onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#f7f9fa'}
              onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'white'}
            >
              Edit profile
            </button>
          ) : (
            <button
              onClick={handleFollowToggle}
              style={{
                padding: '10px 24px',
                backgroundColor: user.isFollowing ? 'white' : '#14171a',
                color: user.isFollowing ? '#14171a' : 'white',
                border: `1px solid ${user.isFollowing ? '#cfd9de' : '#14171a'}`,
                borderRadius: '24px',
                fontWeight: 'bold',
                cursor: 'pointer',
                marginTop: '90px',
                fontSize: '15px',
                transition: 'all 0.2s'
              }}
              onMouseEnter={(e) => {
                if (user.isFollowing) {
                  e.currentTarget.style.backgroundColor = '#fef1f1';
                  e.currentTarget.style.borderColor = '#e0245e';
                  e.currentTarget.style.color = '#e0245e';
                  e.currentTarget.textContent = 'Unfollow';
                } else {
                  e.currentTarget.style.backgroundColor = '#272c30';
                }
              }}
              onMouseLeave={(e) => {
                if (user.isFollowing) {
                  e.currentTarget.style.backgroundColor = 'white';
                  e.currentTarget.style.borderColor = '#cfd9de';
                  e.currentTarget.style.color = '#14171a';
                  e.currentTarget.textContent = 'Following';
                }
              }}
            >
              {user.isFollowing ? 'Following' : 'Follow'}
            </button>
          )}
        </div>

        {/* User Details */}
        <div style={{ marginBottom: '12px' }}>
          <h2 style={{ fontSize: '20px', fontWeight: 'bold', margin: 0, color: '#14171a' }}>
            {user.displayName}
            {user.verified && <span style={{ color: '#1da1f2', marginLeft: '4px', fontSize: '18px' }}>✓</span>}
          </h2>
          <div style={{ color: '#657786', marginBottom: '12px', fontSize: '15px' }}>@{user.username}</div>

          {user.bio && (
            <div style={{ marginBottom: '12px', lineHeight: '1.5', fontSize: '15px', color: '#14171a' }}>
              {user.bio}
            </div>
          )}

          <div style={{ display: 'flex', gap: '12px', fontSize: '15px', color: '#657786', marginBottom: '12px', flexWrap: 'wrap' }}>
            {user.location && (
              <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                <span style={{ fontSize: '16px' }}>📍</span> {user.location}
              </div>
            )}
            {user.website && (
              <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                <span style={{ fontSize: '16px' }}>🔗</span>
                <a 
                  href={user.website} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  style={{ color: '#1da1f2' }}
                  onMouseEnter={(e) => e.currentTarget.style.textDecoration = 'underline'}
                  onMouseLeave={(e) => e.currentTarget.style.textDecoration = 'none'}
                >
                  {user.website.replace(/^https?:\/\//, '').replace(/\/$/, '')}
                </a>
              </div>
            )}
            <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
              <span style={{ fontSize: '16px' }}>📅</span> Joined {formatDate(user.createdAt)}
            </div>
          </div>

          <div style={{ display: 'flex', gap: '20px', fontSize: '15px' }}>
            <div style={{ cursor: 'pointer' }} onMouseEnter={(e) => e.currentTarget.style.textDecoration = 'underline'} onMouseLeave={(e) => e.currentTarget.style.textDecoration = 'none'}>
              <span style={{ fontWeight: 'bold', color: '#14171a' }}>{user.followingCount}</span>
              <span style={{ color: '#657786', marginLeft: '4px' }}>Following</span>
            </div>
            <div style={{ cursor: 'pointer' }} onMouseEnter={(e) => e.currentTarget.style.textDecoration = 'underline'} onMouseLeave={(e) => e.currentTarget.style.textDecoration = 'none'}>
              <span style={{ fontWeight: 'bold', color: '#14171a' }}>{user.followersCount}</span>
              <span style={{ color: '#657786', marginLeft: '4px' }}>Followers</span>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div style={{ borderBottom: '1px solid #e1e8ed', display: 'flex' }}>
        {['Posts', 'Replies', 'Media', 'Likes'].map((tab) => (
          <div
            key={tab}
            onClick={() => setActiveTab(tab.toLowerCase())}
            style={{
              flex: 1,
              textAlign: 'center',
              padding: '16px',
              fontWeight: activeTab === tab.toLowerCase() ? 'bold' : 'normal',
              color: activeTab === tab.toLowerCase() ? '#14171a' : '#657786',
              borderBottom: activeTab === tab.toLowerCase() ? '4px solid #1da1f2' : '4px solid transparent',
              cursor: 'pointer',
              transition: 'all 0.2s',
              fontSize: '15px'
            }}
            onMouseEnter={(e) => {
              if (activeTab !== tab.toLowerCase()) {
                e.currentTarget.style.backgroundColor = '#f7f9fa';
              }
            }}
            onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
          >
            {tab}
          </div>
        ))}
      </div>

      {/* Content */}
      <div>
        {activeTab === 'posts' && (
          <>
            {threadsLoading ? (
              <div style={{ padding: '40px 20px', textAlign: 'center' }}>
                <div style={{
                  display: 'inline-block',
                  width: '40px',
                  height: '40px',
                  border: '4px solid #e1e8ed',
                  borderTop: '4px solid #1da1f2',
                  borderRadius: '50%',
                  animation: 'spin 1s linear infinite'
                }} />
              </div>
            ) : threadsData?.userThreads && threadsData.userThreads.length > 0 ? (
              threadsData.userThreads.map(thread => (
                <ThreadCard key={thread.id} thread={thread} />
              ))
            ) : (
              <div style={{ padding: '60px 40px', textAlign: 'center' }}>
                <div style={{ fontSize: '64px', marginBottom: '16px' }}>📝</div>
                <div style={{ fontSize: '31px', fontWeight: 'bold', color: '#14171a', marginBottom: '8px' }}>
                  No posts yet
                </div>
                <div style={{ fontSize: '15px', color: '#657786' }}>
                  {isOwnProfile ? "When you post, they'll show up here." : `@${user.username} hasn't posted yet.`}
                </div>
              </div>
            )}
          </>
        )}
        
        {activeTab !== 'posts' && (
          <div style={{ padding: '60px 40px', textAlign: 'center' }}>
            <div style={{ fontSize: '64px', marginBottom: '16px' }}>🚧</div>
            <div style={{ fontSize: '20px', fontWeight: 'bold', color: '#14171a', marginBottom: '8px' }}>
              Coming soon
            </div>
            <div style={{ fontSize: '15px', color: '#657786' }}>
              This feature is under development
            </div>
          </div>
        )}
      </div>

      {showEditModal && (
        <EditProfile user={meData?.me || user} onClose={() => setShowEditModal(false)} />
      )}
    </div>
  );
}