// import { Link } from 'react-router-dom';
// import { useAuth } from '../../context/AuthContext';

// export default function Navbar() {
//   const { user, logout, isAuthenticated } = useAuth();

//   return (
//     <nav style={{
//       borderBottom: '1px solid #e1e8ed',
//       padding: '16px 20px',
//       backgroundColor: 'white',
//       position: 'sticky',
//       top: 0,
//       zIndex: 1000
//     }}>
//       <div style={{
//         maxWidth: '1200px',
//         margin: '0 auto',
//         display: 'flex',
//         justifyContent: 'space-between',
//         alignItems: 'center'
//       }}>
//         <Link to="/" style={{
//           fontSize: '24px',
//           fontWeight: 'bold',
//           color: '#1da1f2',
//           textDecoration: 'none'
//         }}>
//           🐦 Twitter Clone
//         </Link>

//         {isAuthenticated && (
//           <div style={{ display: 'flex', gap: '20px', alignItems: 'center' }}>
//             <Link to="/" style={{
//               color: '#14171a',
//               textDecoration: 'none',
//               fontWeight: '600'
//             }}>
//               Home
//             </Link>
            
//             <span style={{ color: '#657786' }}>
//               @{user?.username}
//             </span>

//             <button
//               onClick={logout}
//               style={{
//                 padding: '8px 16px',
//                 backgroundColor: '#f7f9fa',
//                 border: '1px solid #e1e8ed',
//                 borderRadius: '20px',
//                 cursor: 'pointer',
//                 fontWeight: '600',
//                 color: '#14171a'
//               }}
//             >
//               Logout
//             </button>
//           </div>
//         )}
//       </div>
//     </nav>
//   );
// }














import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

export default function Navbar() {
  const navigate = useNavigate();
  const { user, logout, isAuthenticated } = useAuth();

  const handleProfileClick = () => {
    console.log('Profile clicked, user:', user); // Debug log
    if (user?.username) {
      navigate(`/profile/${user.username}`)
    } else {
      console.error('No username found for user:', user);
      alert('Please log out and log in again to view your profile');
    }
  };

  return (
    <nav style={{
      borderBottom: '1px solid #e1e8ed',
      padding: '12px 20px',
      backgroundColor: 'white',
      position: 'sticky',
      top: 0,
      zIndex: 1000
    }}>
      <div style={{
        maxWidth: '1200px',
        margin: '0 auto',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center'
      }}>
        <Link to="/" style={{
          fontSize: '28px',
          fontWeight: 'bold',
          color: '#1da1f2',
          textDecoration: 'none',
          display: 'flex',
          alignItems: 'center',
          gap: '8px'
        }}>
          🐦 Twitter Clone
        </Link>

        {isAuthenticated && (
          <div style={{ display: 'flex', gap: '24px', alignItems: 'center' }}>
            <Link to="/" style={{
              color: '#14171a',
              textDecoration: 'none',
              fontWeight: '600',
              fontSize: '15px',
              transition: 'color 0.2s'
            }}
            onMouseEnter={(e) => e.currentTarget.style.color = '#1da1f2'}
            onMouseLeave={(e) => e.currentTarget.style.color = '#14171a'}
            >
              Home
            </Link>

            <button
              onClick={handleProfileClick}
              style={{
                background: 'none',
                border: 'none',
                color: '#14171a',
                textDecoration: 'none',
                fontWeight: '600',
                fontSize: '15px',
                cursor: 'pointer',
                padding: 0,
                transition: 'color 0.2s'
              }}
              onMouseEnter={(e) => e.currentTarget.style.color = '#1da1f2'}
              onMouseLeave={(e) => e.currentTarget.style.color = '#14171a'}
            >
              Profile
            </button>

            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
              padding: '8px 12px',
              backgroundColor: '#f7f9fa',
              borderRadius: '20px',
              cursor: 'pointer'
            }}
            onClick={handleProfileClick}
            >
              <div style={{ 
                width: '32px', 
                height: '32px', 
                borderRadius: '50%',
                backgroundColor: '#1da1f2',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'white',
                fontWeight: 'bold',
                fontSize: '14px'
              }}>
                {user?.username?.[0]?.toUpperCase() || user?.displayName?.[0]?.toUpperCase() || '?'}
              </div>
              <span style={{ color: '#657786', fontSize: '14px' }}>
                @{user?.username || 'loading...'}
              </span>
            </div>

            <button
              onClick={logout}
              style={{
                padding: '8px 20px',
                backgroundColor: 'white',
                border: '1px solid #e1e8ed',
                borderRadius: '20px',
                cursor: 'pointer',
                fontWeight: '700',
                fontSize: '14px',
                color: '#14171a',
                transition: 'all 0.2s'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = '#f7f9fa';
                e.currentTarget.style.borderColor = '#1da1f2';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = 'white';
                e.currentTarget.style.borderColor = '#e1e8ed';
              }}
            >
              Logout
            </button>
          </div>
        )}
      </div>
    </nav>
  );
}