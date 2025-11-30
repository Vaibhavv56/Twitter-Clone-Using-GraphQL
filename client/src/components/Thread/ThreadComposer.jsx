// // import { useState } from 'react';
// // import { useMutation } from '@apollo/client';
// // import { CREATE_THREAD } from '../../graphql/mutations';
// // import { GET_FEED, GET_ALL_THREADS } from '../../graphql/queries';

// // export default function ThreadComposer() {
// //   const [content, setContent] = useState('');

// //   const [createThread, { loading }] = useMutation(CREATE_THREAD, {
// //     refetchQueries: [{ query: GET_FEED }, { query: GET_ALL_THREADS }],
// //     onCompleted: () => {
// //       setContent('');
// //     }
// //   });

// //   const handleSubmit = (e) => {
// //     e.preventDefault();
// //     if (content.trim()) {
// //       createThread({ variables: { content } });
// //     }
// //   };

// //   return (
// //     <div style={{
// //       borderBottom: '1px solid #e1e8ed',
// //       padding: '16px',
// //       backgroundColor: 'white'
// //     }}>
// //       <form onSubmit={handleSubmit}>
// //         <textarea
// //           value={content}
// //           onChange={(e) => setContent(e.target.value)}
// //           placeholder="What's happening?"
// //           maxLength={280}
// //           style={{
// //             width: '100%',
// //             minHeight: '80px',
// //             padding: '12px',
// //             fontSize: '19px',
// //             border: 'none',
// //             outline: 'none',
// //             resize: 'none',
// //             fontFamily: 'inherit'
// //           }}
// //         />
        
// //         <div style={{
// //           display: 'flex',
// //           justifyContent: 'space-between',
// //           alignItems: 'center',
// //           marginTop: '12px'
// //         }}>
// //           <span style={{
// //             color: content.length > 260 ? '#e0245e' : '#657786',
// //             fontSize: '14px'
// //           }}>
// //             {content.length}/280
// //           </span>

// //           <button
// //             type="submit"
// //             disabled={!content.trim() || loading}
// //             style={{
// //               padding: '10px 24px',
// //               backgroundColor: content.trim() && !loading ? '#1da1f2' : '#aaa',
// //               color: 'white',
// //               border: 'none',
// //               borderRadius: '24px',
// //               fontWeight: 'bold',
// //               fontSize: '15px',
// //               cursor: content.trim() && !loading ? 'pointer' : 'not-allowed'
// //             }}
// //           >
// //             {loading ? 'Posting...' : 'Post'}
// //           </button>
// //         </div>
// //       </form>
// //     </div>
// //   );
// // }



















// import { useState } from 'react';
// import { useMutation } from '@apollo/client';
// import { CREATE_THREAD } from '../../graphql/mutations';
// import { GET_FEED, GET_ALL_THREADS } from '../../graphql/queries';

// export default function ThreadComposer() {
//   const [content, setContent] = useState('');
//   const [mediaFiles, setMediaFiles] = useState([]);
//   const [mediaUrls, setMediaUrls] = useState([]);
//   const [uploading, setUploading] = useState(false);

//   const [createThread, { loading }] = useMutation(CREATE_THREAD, {
//     refetchQueries: [{ query: GET_FEED }, { query: GET_ALL_THREADS }],
//     onCompleted: () => {
//       setContent('');
//       setMediaFiles([]);
//       setMediaUrls([]);
//     }
//   });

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
//     return data;
//   };

//   const handleMediaSelect = (e) => {
//     const files = Array.from(e.target.files);
//     setMediaFiles(prevFiles => [...prevFiles, ...files].slice(0, 4)); // Max 4 images
//   };

//   const removeMedia = (index) => {
//     setMediaFiles(prevFiles => prevFiles.filter((_, i) => i !== index));
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     if (!content.trim() && mediaFiles.length === 0) return;

//     setUploading(true);
//     try {
//       let media = [];
      
//       if (mediaFiles.length > 0) {
//         const uploadPromises = mediaFiles.map(file => uploadFile(file));
//         const uploadedMedia = await Promise.all(uploadPromises);
//         media = uploadedMedia.map(m => ({
//           type: 'image',
//           url: m.url,
//           publicId: m.publicId
//         }));
//       }

//       await createThread({ 
//         variables: { 
//           content: content || ' ', // Cloudinary requires content
//           media 
//         } 
//       });
//     } catch (error) {
//       console.error('Error creating thread:', error);
//       alert('Failed to create post');
//     } finally {
//       setUploading(false);
//     }
//   };

//   return (
//     <div style={{
//       borderBottom: '1px solid #e1e8ed',
//       padding: '16px',
//       backgroundColor: 'white'
//     }}>
//       <form onSubmit={handleSubmit}>
//         <textarea
//           value={content}
//           onChange={(e) => setContent(e.target.value)}
//           placeholder="What's happening?"
//           maxLength={280}
//           style={{
//             width: '100%',
//             minHeight: '80px',
//             padding: '12px',
//             fontSize: '19px',
//             border: 'none',
//             outline: 'none',
//             resize: 'none',
//             fontFamily: 'inherit'
//           }}
//         />

//         {/* Media Preview */}
//         {mediaFiles.length > 0 && (
//           <div style={{
//             display: 'grid',
//             gridTemplateColumns: mediaFiles.length === 1 ? '1fr' : '1fr 1fr',
//             gap: '8px',
//             marginTop: '12px',
//             marginBottom: '12px'
//           }}>
//             {mediaFiles.map((file, index) => (
//               <div key={index} style={{ position: 'relative' }}>
//                 <img
//                   src={URL.createObjectURL(file)}
//                   alt={`Upload ${index + 1}`}
//                   style={{
//                     width: '100%',
//                     height: '200px',
//                     objectFit: 'cover',
//                     borderRadius: '16px'
//                   }}
//                 />
//                 <button
//                   type="button"
//                   onClick={() => removeMedia(index)}
//                   style={{
//                     position: 'absolute',
//                     top: '8px',
//                     right: '8px',
//                     backgroundColor: 'rgba(0,0,0,0.75)',
//                     color: 'white',
//                     border: 'none',
//                     borderRadius: '50%',
//                     width: '32px',
//                     height: '32px',
//                     cursor: 'pointer',
//                     fontSize: '18px'
//                   }}
//                 >
//                   ✕
//                 </button>
//               </div>
//             ))}
//           </div>
//         )}
        
//         <div style={{
//           display: 'flex',
//           justifyContent: 'space-between',
//           alignItems: 'center',
//           marginTop: '12px'
//         }}>
//           <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
//             <label style={{
//               cursor: 'pointer',
//               fontSize: '20px',
//               padding: '8px',
//               borderRadius: '50%',
//               transition: 'background-color 0.2s'
//             }}
//             onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#e8f5fe'}
//             onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
//             >
//               🖼️
//               <input
//                 type="file"
//                 accept="image/*,video/*"
//                 multiple
//                 onChange={handleMediaSelect}
//                 disabled={mediaFiles.length >= 4}
//                 style={{ display: 'none' }}
//               />
//             </label>

//             <span style={{
//               color: content.length > 260 ? '#e0245e' : '#657786',
//               fontSize: '14px'
//             }}>
//               {content.length}/280
//             </span>
//           </div>

//           <button
//             type="submit"
//             disabled={(!content.trim() && mediaFiles.length === 0) || loading || uploading}
//             style={{
//               padding: '10px 24px',
//               backgroundColor: (content.trim() || mediaFiles.length > 0) && !loading && !uploading ? '#1da1f2' : '#aaa',
//               color: 'white',
//               border: 'none',
//               borderRadius: '24px',
//               fontWeight: 'bold',
//               fontSize: '15px',
//               cursor: (content.trim() || mediaFiles.length > 0) && !loading && !uploading ? 'pointer' : 'not-allowed'
//             }}
//           >
//             {loading || uploading ? 'Posting...' : 'Post'}
//           </button>
//         </div>
//       </form>
//     </div>
//   );
// }














import { useState } from 'react';
import { useMutation } from '@apollo/client';
import { CREATE_THREAD } from '../../graphql/mutations';
import { GET_FEED, GET_ALL_THREADS } from '../../graphql/queries';
import { useAuth } from '../../context/AuthContext';

export default function ThreadComposer() {
  const { user } = useAuth();
  const [content, setContent] = useState('');
  const [mediaFiles, setMediaFiles] = useState([]);
  const [uploading, setUploading] = useState(false);

  const [createThread, { loading }] = useMutation(CREATE_THREAD, {
    refetchQueries: [{ query: GET_FEED }, { query: GET_ALL_THREADS }],
    onCompleted: () => {
      setContent('');
      setMediaFiles([]);
    }
  });

  const uploadFile = async (file) => {
  // Convert file → Base64
  const toBase64 = (file) =>
    new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => resolve(reader.result);
      reader.onerror = reject;
    });

  const base64 = await toBase64(file);

  const token = localStorage.getItem("token");

  const response = await fetch("http://localhost:4000/upload-base64", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({ image: base64 }),
  });

  if (!response.ok) throw new Error("Upload failed");

  return await response.json();
};


  const handleMediaSelect = (e) => {
    const files = Array.from(e.target.files);
    setMediaFiles(prevFiles => [...prevFiles, ...files].slice(0, 4));
  };

  const removeMedia = (index) => {
    setMediaFiles(prevFiles => prevFiles.filter((_, i) => i !== index));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!content.trim() && mediaFiles.length === 0) return;

    setUploading(true);
    try {
      let media = [];
      
      if (mediaFiles.length > 0) {
        const uploadPromises = mediaFiles.map(file => uploadFile(file));
        const uploadedMedia = await Promise.all(uploadPromises);
        media = uploadedMedia.map(m => ({
          type: 'image',
          url: m.url,
          publicId: m.publicId
        }));
      }

      await createThread({ 
        variables: { 
          content: content || ' ',
          media 
        } 
      });
    } catch (error) {
      console.error('Error creating thread:', error);
      alert('Failed to create post. Please try again.');
    } finally {
      setUploading(false);
    }
  };

  return (
    <div style={{
      borderBottom: '1px solid #e1e8ed',
      padding: '16px',
      backgroundColor: 'white'
    }}>
      <form onSubmit={handleSubmit}>
        <div style={{ display: 'flex', gap: '12px' }}>
          {/* User Avatar */}
          <div style={{
            width: '48px',
            height: '48px',
            borderRadius: '50%',
            backgroundColor: '#1da1f2',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: 'white',
            fontWeight: 'bold',
            fontSize: '20px',
            flexShrink: 0
          }}>
            {user?.username?.[0]?.toUpperCase()}
          </div>

          <div style={{ flex: 1 }}>
            <textarea
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="What's happening?"
              maxLength={280}
              style={{
                width: '100%',
                minHeight: '80px',
                padding: '12px',
                fontSize: '19px',
                border: 'none',
                outline: 'none',
                resize: 'none',
                fontFamily: 'inherit'
              }}
            />

            {/* Media Preview */}
            {mediaFiles.length > 0 && (
              <div style={{
                display: 'grid',
                gridTemplateColumns: mediaFiles.length === 1 ? '1fr' : '1fr 1fr',
                gap: '8px',
                marginTop: '12px',
                marginBottom: '12px'
              }}>
                {mediaFiles.map((file, index) => (
                  <div key={index} style={{ position: 'relative', borderRadius: '16px', overflow: 'hidden' }}>
                    <img
                      src={URL.createObjectURL(file)}
                      alt={`Upload ${index + 1}`}
                      style={{
                        width: '100%',
                        height: '200px',
                        objectFit: 'cover'
                      }}
                    />
                    <button
                      type="button"
                      onClick={() => removeMedia(index)}
                      style={{
                        position: 'absolute',
                        top: '8px',
                        right: '8px',
                        backgroundColor: 'rgba(15, 20, 25, 0.75)',
                        color: 'white',
                        border: 'none',
                        borderRadius: '50%',
                        width: '32px',
                        height: '32px',
                        cursor: 'pointer',
                        fontSize: '18px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        transition: 'background-color 0.2s'
                      }}
                      onMouseEnter={(e) => e.currentTarget.style.backgroundColor = 'rgba(39, 44, 48, 0.75)'}
                      onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'rgba(15, 20, 25, 0.75)'}
                    >
                      ✕
                    </button>
                  </div>
                ))}
              </div>
            )}
            
            <div style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginTop: '12px',
              paddingTop: '12px',
              borderTop: '1px solid #e1e8ed'
            }}>
              <div style={{ display: 'flex', gap: '4px', alignItems: 'center' }}>
                <label style={{
                  cursor: mediaFiles.length >= 4 ? 'not-allowed' : 'pointer',
                  fontSize: '20px',
                  padding: '8px',
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  transition: 'background-color 0.2s',
                  opacity: mediaFiles.length >= 4 ? 0.5 : 1,
                  color: '#1da1f2'
                }}
                onMouseEnter={(e) => {
                  if (mediaFiles.length < 4) {
                    e.currentTarget.style.backgroundColor = '#e8f5fe';
                  }
                }}
                onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
                >
                  📷
                  <input
                    type="file"
                    accept="image/*,video/*"
                    multiple
                    onChange={handleMediaSelect}
                    disabled={mediaFiles.length >= 4}
                    style={{ display: 'none' }}
                  />
                </label>

                {mediaFiles.length > 0 && (
                  <span style={{
                    color: '#657786',
                    fontSize: '13px',
                    marginLeft: '8px'
                  }}>
                    {mediaFiles.length}/4 {mediaFiles.length === 1 ? 'photo' : 'photos'}
                  </span>
                )}

                <div style={{ flex: 1 }} />

                {content.length > 0 && (
                  <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px'
                  }}>
                    <div style={{
                      width: '30px',
                      height: '30px',
                      borderRadius: '50%',
                      border: `2px solid ${content.length > 260 ? '#e0245e' : content.length > 240 ? '#ffad1f' : '#1da1f2'}`,
                      position: 'relative',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center'
                    }}>
                      <span style={{
                        fontSize: '11px',
                        color: content.length > 260 ? '#e0245e' : '#657786',
                        fontWeight: 'bold'
                      }}>
                        {280 - content.length}
                      </span>
                    </div>
                  </div>
                )}
              </div>

              <button
                type="submit"
                disabled={(!content.trim() && mediaFiles.length === 0) || loading || uploading}
                style={{
                  padding: '10px 24px',
                  backgroundColor: (content.trim() || mediaFiles.length > 0) && !loading && !uploading ? '#1da1f2' : '#8ed0f0',
                  color: 'white',
                  border: 'none',
                  borderRadius: '24px',
                  fontWeight: 'bold',
                  fontSize: '15px',
                  cursor: (content.trim() || mediaFiles.length > 0) && !loading && !uploading ? 'pointer' : 'not-allowed',
                  transition: 'background-color 0.2s'
                }}
                onMouseEnter={(e) => {
                  if ((content.trim() || mediaFiles.length > 0) && !loading && !uploading) {
                    e.currentTarget.style.backgroundColor = '#1a91da';
                  }
                }}
                onMouseLeave={(e) => {
                  if ((content.trim() || mediaFiles.length > 0) && !loading && !uploading) {
                    e.currentTarget.style.backgroundColor = '#1da1f2';
                  }
                }}
              >
                {loading || uploading ? (
                  <span>Posting...</span>
                ) : (
                  'Post'
                )}
              </button>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
}