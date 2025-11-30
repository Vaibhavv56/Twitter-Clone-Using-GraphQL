// import { useState } from 'react';
// import { useMutation } from '@apollo/client';
// import { UPDATE_PROFILE } from '../../graphql/mutations';
// import { GET_ME, GET_USER } from '../../graphql/queries';
// import { useAuth } from '../../context/AuthContext';

// export default function EditProfile({ user, onClose }) {
//   const { user: currentUser } = useAuth();
//   const [formData, setFormData] = useState({
//     displayName: user.displayName || '',
//     bio: user.bio || '',
//     location: user.location || '',
//     website: user.website || ''
//   });
//   const [avatarFile, setAvatarFile] = useState(null);
//   const [coverFile, setCoverFile] = useState(null);
//   const [uploading, setUploading] = useState(false);

//   const [updateProfile, { loading }] = useMutation(UPDATE_PROFILE, {
//     refetchQueries: [
//       { query: GET_ME },
//       { query: GET_USER, variables: { username: currentUser.username } }
//     ],
//     onCompleted: () => {
//       onClose();
//     }
//   });

//   const handleChange = (e) => {
//     setFormData({
//       ...formData,
//       [e.target.name]: e.target.value
//     });
//   };

//   const uploadFile = async (file) => {
//     const formData = new FormData();
//     formData.append('file', file);

//     const token = localStorage.getItem('token');
//     const response = await fetch('http://localhost:4000/upload', {
//       method: 'POST',
//       headers: {
//         'Authorization': `Bearer ${token}`
//       },
//       body: formData
//     });

//     if (!response.ok) throw new Error('Upload failed');
    
//     const data = await response.json();
//     return data.url;
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setUploading(true);

//     try {
//       let avatarUrl = user.avatar;
//       let coverUrl = user.coverPhoto;

//       if (avatarFile) {
//         avatarUrl = await uploadFile(avatarFile);
//       }

//       if (coverFile) {
//         coverUrl = await uploadFile(coverFile);
//       }

//       await updateProfile({
//         variables: {
//           ...formData,
//           avatar: avatarUrl,
//           coverPhoto: coverUrl
//         }
//       });
//     } catch (error) {
//       console.error('Error updating profile:', error);
//       alert('Failed to update profile');
//     } finally {
//       setUploading(false);
//     }
//   };

//   return (
//     <div style={{
//       position: 'fixed',
//       top: 0,
//       left: 0,
//       right: 0,
//       bottom: 0,
//       backgroundColor: 'rgba(0,0,0,0.4)',
//       display: 'flex',
//       alignItems: 'center',
//       justifyContent: 'center',
//       zIndex: 1000
//     }}>
//       <div style={{
//         backgroundColor: 'white',
//         borderRadius: '16px',
//         width: '90%',
//         maxWidth: '600px',
//         maxHeight: '90vh',
//         overflow: 'auto'
//       }}>
//         {/* Header */}
//         <div style={{
//           padding: '16px',
//           borderBottom: '1px solid #e1e8ed',
//           display: 'flex',
//           justifyContent: 'space-between',
//           alignItems: 'center'
//         }}>
//           <button
//             onClick={onClose}
//             style={{
//               border: 'none',
//               background: 'none',
//               fontSize: '18px',
//               cursor: 'pointer'
//             }}
//           >
//             ✕
//           </button>
//           <h2 style={{ fontSize: '20px', fontWeight: 'bold', margin: 0 }}>Edit profile</h2>
//           <button
//             onClick={handleSubmit}
//             disabled={loading || uploading}
//             style={{
//               padding: '8px 16px',
//               backgroundColor: '#1da1f2',
//               color: 'white',
//               border: 'none',
//               borderRadius: '20px',
//               fontWeight: 'bold',
//               cursor: loading || uploading ? 'not-allowed' : 'pointer',
//               opacity: loading || uploading ? 0.6 : 1
//             }}
//           >
//             {loading || uploading ? 'Saving...' : 'Save'}
//           </button>
//         </div>

//         {/* Form */}
//         <form onSubmit={handleSubmit} style={{ padding: '0' }}>
//           {/* Cover Photo */}
//           <div style={{
//             height: '200px',
//             backgroundColor: '#cfd9de',
//             backgroundImage: coverFile ? `url(${URL.createObjectURL(coverFile)})` : (user.coverPhoto ? `url(${user.coverPhoto})` : 'none'),
//             backgroundSize: 'cover',
//             backgroundPosition: 'center',
//             display: 'flex',
//             alignItems: 'center',
//             justifyContent: 'center',
//             position: 'relative'
//           }}>
//             <label style={{
//               padding: '10px',
//               backgroundColor: 'rgba(0,0,0,0.5)',
//               borderRadius: '50%',
//               cursor: 'pointer',
//               fontSize: '20px'
//             }}>
//               📷
//               <input
//                 type="file"
//                 accept="image/*"
//                 onChange={(e) => setCoverFile(e.target.files[0])}
//                 style={{ display: 'none' }}
//               />
//             </label>
//           </div>

//           {/* Avatar */}
//           <div style={{ padding: '16px', marginTop: '-67px' }}>
//             <div style={{ position: 'relative', width: '134px' }}>
//               <img
//                 src={avatarFile ? URL.createObjectURL(avatarFile) : user.avatar}
//                 alt="Avatar"
//                 style={{
//                   width: '134px',
//                   height: '134px',
//                   borderRadius: '50%',
//                   border: '4px solid white'
//                 }}
//               />
//               <label style={{
//                 position: 'absolute',
//                 top: '50%',
//                 left: '50%',
//                 transform: 'translate(-50%, -50%)',
//                 padding: '10px',
//                 backgroundColor: 'rgba(0,0,0,0.5)',
//                 borderRadius: '50%',
//                 cursor: 'pointer',
//                 fontSize: '20px'
//               }}>
//                 📷
//                 <input
//                   type="file"
//                   accept="image/*"
//                   onChange={(e) => setAvatarFile(e.target.files[0])}
//                   style={{ display: 'none' }}
//                 />
//               </label>
//             </div>
//           </div>

//           {/* Form Fields */}
//           <div style={{ padding: '0 16px 16px' }}>
//             <div style={{ marginBottom: '20px' }}>
//               <label style={{ display: 'block', marginBottom: '8px', fontWeight: 'bold' }}>
//                 Name
//               </label>
//               <input
//                 type="text"
//                 name="displayName"
//                 value={formData.displayName}
//                 onChange={handleChange}
//                 style={{
//                   width: '100%',
//                   padding: '12px',
//                   border: '1px solid #e1e8ed',
//                   borderRadius: '8px',
//                   outline: 'none'
//                 }}
//               />
//             </div>

//             <div style={{ marginBottom: '20px' }}>
//               <label style={{ display: 'block', marginBottom: '8px', fontWeight: 'bold' }}>
//                 Bio
//               </label>
//               <textarea
//                 name="bio"
//                 value={formData.bio}
//                 onChange={handleChange}
//                 maxLength={160}
//                 style={{
//                   width: '100%',
//                   padding: '12px',
//                   border: '1px solid #e1e8ed',
//                   borderRadius: '8px',
//                   outline: 'none',
//                   minHeight: '80px',
//                   resize: 'vertical'
//                 }}
//               />
//               <div style={{ textAlign: 'right', color: '#657786', fontSize: '13px' }}>
//                 {formData.bio.length}/160
//               </div>
//             </div>

//             <div style={{ marginBottom: '20px' }}>
//               <label style={{ display: 'block', marginBottom: '8px', fontWeight: 'bold' }}>
//                 Location
//               </label>
//               <input
//                 type="text"
//                 name="location"
//                 value={formData.location}
//                 onChange={handleChange}
//                 style={{
//                   width: '100%',
//                   padding: '12px',
//                   border: '1px solid #e1e8ed',
//                   borderRadius: '8px',
//                   outline: 'none'
//                 }}
//               />
//             </div>

//             <div style={{ marginBottom: '20px' }}>
//               <label style={{ display: 'block', marginBottom: '8px', fontWeight: 'bold' }}>
//                 Website
//               </label>
//               <input
//                 type="url"
//                 name="website"
//                 value={formData.website}
//                 onChange={handleChange}
//                 placeholder="https://example.com"
//                 style={{
//                   width: '100%',
//                   padding: '12px',
//                   border: '1px solid #e1e8ed',
//                   borderRadius: '8px',
//                   outline: 'none'
//                 }}
//               />
//             </div>
//           </div>
//         </form>
//       </div>
//     </div>
//   );
// }










import { useState } from 'react';
import { useMutation } from '@apollo/client';
import { UPDATE_PROFILE } from '../../graphql/mutations';
import { GET_ME, GET_USER } from '../../graphql/queries';
import { useAuth } from '../../context/AuthContext';

export default function EditProfile({ user, onClose }) {
  const { user: currentUser } = useAuth();
  const [formData, setFormData] = useState({
    displayName: user.displayName || '',
    bio: user.bio || '',
    location: user.location || '',
    website: user.website || ''
  });
  const [avatarFile, setAvatarFile] = useState(null);
  const [coverFile, setCoverFile] = useState(null);
  const [avatarPreview, setAvatarPreview] = useState(user.avatar);
  const [coverPreview, setCoverPreview] = useState(user.coverPhoto);
  const [uploading, setUploading] = useState(false);

  const [updateProfile, { loading }] = useMutation(UPDATE_PROFILE, {
    refetchQueries: [
      { query: GET_ME },
      { query: GET_USER, variables: { username: currentUser.username } }
    ],
    onCompleted: () => {
      onClose();
    }
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleAvatarChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setAvatarFile(file);
      setAvatarPreview(URL.createObjectURL(file));
    }
  };

  const handleCoverChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setCoverFile(file);
      setCoverPreview(URL.createObjectURL(file));
    }
  };

  const uploadFile = async (file) => {
    const formData = new FormData();
    formData.append('file', file);

    const token = localStorage.getItem('token');
    const response = await fetch('http://localhost:4000/upload', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${token}`
      },
      body: formData
    });

    if (!response.ok) throw new Error('Upload failed');
    
    const data = await response.json();
    return data.url;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setUploading(true);

    try {
      let avatarUrl = user.avatar;
      let coverUrl = user.coverPhoto;

      if (avatarFile) {
        avatarUrl = await uploadFile(avatarFile);
      }

      if (coverFile) {
        coverUrl = await uploadFile(coverFile);
      }

      await updateProfile({
        variables: {
          ...formData,
          avatar: avatarUrl,
          coverPhoto: coverUrl
        }
      });
    } catch (error) {
      console.error('Error updating profile:', error);
      alert('Failed to update profile. Please try again.');
    } finally {
      setUploading(false);
    }
  };

  return (
    <div style={{
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      backgroundColor: 'rgba(91, 112, 131, 0.4)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      zIndex: 1000,
      padding: '20px'
    }}
    onClick={onClose}
    >
      <div style={{
        backgroundColor: 'white',
        borderRadius: '16px',
        width: '100%',
        maxWidth: '600px',
        maxHeight: '90vh',
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column'
      }}
      onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div style={{
          padding: '12px 16px',
          borderBottom: '1px solid #e1e8ed',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '24px' }}>
            <button
              onClick={onClose}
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
                color: '#14171a'
              }}
            >
              ✕
            </button>
            <h2 style={{ fontSize: '20px', fontWeight: 'bold', margin: 0 }}>Edit profile</h2>
          </div>
          <button
            onClick={handleSubmit}
            disabled={loading || uploading}
            style={{
              padding: '8px 16px',
              backgroundColor: loading || uploading ? '#8ed0f0' : '#14171a',
              color: 'white',
              border: 'none',
              borderRadius: '20px',
              fontWeight: 'bold',
              cursor: loading || uploading ? 'not-allowed' : 'pointer',
              fontSize: '15px',
              transition: 'background-color 0.2s'
            }}
            onMouseEnter={(e) => {
              if (!loading && !uploading) {
                e.currentTarget.style.backgroundColor = '#272c30';
              }
            }}
            onMouseLeave={(e) => {
              if (!loading && !uploading) {
                e.currentTarget.style.backgroundColor = '#14171a';
              }
            }}
          >
            {loading || uploading ? 'Saving...' : 'Save'}
          </button>
        </div>

        {/* Content */}
        <div style={{ overflowY: 'auto', flex: 1 }}>
          <form onSubmit={handleSubmit}>
            {/* Cover Photo */}
            <div style={{
              height: '200px',
              backgroundColor: '#cfd9de',
              backgroundImage: coverPreview ? `url(${coverPreview})` : 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
              backgroundSize: 'cover',
              backgroundPosition: 'center',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '12px',
              position: 'relative'
            }}>
              <label style={{
                width: '44px',
                height: '44px',
                backgroundColor: 'rgba(0, 0, 0, 0.5)',
                borderRadius: '50%',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '20px',
                transition: 'background-color 0.2s'
              }}
              onMouseEnter={(e) => e.currentTarget.style.backgroundColor = 'rgba(0, 0, 0, 0.7)'}
              onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'rgba(0, 0, 0, 0.5)'}
              >
                📷
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleCoverChange}
                  style={{ display: 'none' }}
                />
              </label>
              {coverPreview && (
                <button
                  type="button"
                  onClick={() => {
                    setCoverFile(null);
                    setCoverPreview('');
                  }}
                  style={{
                    width: '44px',
                    height: '44px',
                    backgroundColor: 'rgba(0, 0, 0, 0.5)',
                    border: 'none',
                    borderRadius: '50%',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '20px',
                    color: 'white',
                    transition: 'background-color 0.2s'
                  }}
                  onMouseEnter={(e) => e.currentTarget.style.backgroundColor = 'rgba(0, 0, 0, 0.7)'}
                  onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'rgba(0, 0, 0, 0.5)'}
                >
                  ✕
                </button>
              )}
            </div>

            {/* Avatar */}
            <div style={{ padding: '0 16px', marginTop: '-67px', marginBottom: '12px' }}>
              <div style={{ position: 'relative', width: '134px' }}>
                <img
                  src={avatarPreview || `https://ui-avatars.com/api/?name=${encodeURIComponent(user.displayName)}&size=134&background=1da1f2&color=fff`}
                  alt="Avatar"
                  style={{
                    width: '134px',
                    height: '134px',
                    borderRadius: '50%',
                    border: '4px solid white',
                    backgroundColor: 'white'
                  }}
                />
                <label style={{
                  position: 'absolute',
                  top: '50%',
                  left: '50%',
                  transform: 'translate(-50%, -50%)',
                  width: '44px',
                  height: '44px',
                  backgroundColor: 'rgba(0, 0, 0, 0.5)',
                  borderRadius: '50%',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '20px',
                  transition: 'background-color 0.2s'
                }}
                onMouseEnter={(e) => e.currentTarget.style.backgroundColor = 'rgba(0, 0, 0, 0.7)'}
                onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'rgba(0, 0, 0, 0.5)'}
                >
                  📷
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleAvatarChange}
                    style={{ display: 'none' }}
                  />
                </label>
              </div>
            </div>

            {/* Form Fields */}
            <div style={{ padding: '0 16px 16px' }}>
              <div style={{ marginBottom: '20px' }}>
                <div style={{
                  position: 'relative',
                  border: '1px solid #cfd9de',
                  borderRadius: '4px',
                  padding: '8px 12px'
                }}>
                  <label style={{
                    position: 'absolute',
                    top: '4px',
                    left: '12px',
                    fontSize: '13px',
                    color: '#657786'
                  }}>
                    Name
                  </label>
                  <input
                    type="text"
                    name="displayName"
                    value={formData.displayName}
                    onChange={handleChange}
                    style={{
                      width: '100%',
                      border: 'none',
                      outline: 'none',
                      fontSize: '17px',
                      marginTop: '16px',
                      color: '#14171a'
                    }}
                    maxLength={50}
                  />
                  <div style={{ textAlign: 'right', fontSize: '13px', color: '#657786', marginTop: '4px' }}>
                    {formData.displayName.length} / 50
                  </div>
                </div>
              </div>

              <div style={{ marginBottom: '20px' }}>
                <div style={{
                  position: 'relative',
                  border: '1px solid #cfd9de',
                  borderRadius: '4px',
                  padding: '8px 12px'
                }}>
                  <label style={{
                    position: 'absolute',
                    top: '4px',
                    left: '12px',
                    fontSize: '13px',
                    color: '#657786'
                  }}>
                    Bio
                  </label>
                  <textarea
                    name="bio"
                    value={formData.bio}
                    onChange={handleChange}
                    maxLength={160}
                    style={{
                      width: '100%',
                      border: 'none',
                      outline: 'none',
                      fontSize: '17px',
                      marginTop: '16px',
                      minHeight: '60px',
                      resize: 'vertical',
                      color: '#14171a'
                    }}
                  />
                  <div style={{ textAlign: 'right', fontSize: '13px', color: '#657786', marginTop: '4px' }}>
                    {formData.bio.length} / 160
                  </div>
                </div>
              </div>

              <div style={{ marginBottom: '20px' }}>
                <div style={{
                  position: 'relative',
                  border: '1px solid #cfd9de',
                  borderRadius: '4px',
                  padding: '8px 12px'
                }}>
                  <label style={{
                    position: 'absolute',
                    top: '4px',
                    left: '12px',
                    fontSize: '13px',
                    color: '#657786'
                  }}>
                    Location
                  </label>
                  <input
                    type="text"
                    name="location"
                    value={formData.location}
                    onChange={handleChange}
                    style={{
                      width: '100%',
                      border: 'none',
                      outline: 'none',
                      fontSize: '17px',
                      marginTop: '16px',
                      color: '#14171a'
                    }}
                    maxLength={30}
                  />
                </div>
              </div>

              <div style={{ marginBottom: '20px' }}>
                <div style={{
                  position: 'relative',
                  border: '1px solid #cfd9de',
                  borderRadius: '4px',
                  padding: '8px 12px'
                }}>
                  <label style={{
                    position: 'absolute',
                    top: '4px',
                    left: '12px',
                    fontSize: '13px',
                    color: '#657786'
                  }}>
                    Website
                  </label>
                  <input
                    type="url"
                    name="website"
                    value={formData.website}
                    onChange={handleChange}
                    placeholder="https://example.com"
                    style={{
                      width: '100%',
                      border: 'none',
                      outline: 'none',
                      fontSize: '17px',
                      marginTop: '16px',
                      color: '#14171a'
                    }}
                  />
                </div>
              </div>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}