// import { useQuery } from '@apollo/client';
// import { GET_ALL_THREADS } from '../../graphql/queries';
// import ThreadCard from '../Thread/ThreadCard';
// import ThreadComposer from '../Thread/ThreadComposer';

// export default function Feed() {
//   const { data, loading, error } = useQuery(GET_ALL_THREADS, {
//     pollInterval: 5000 // Refetch every 5 seconds
//   });

//   if (error) return <div style={{ padding: '20px', color: 'red' }}>Error: {error.message}</div>;

//   return (
//     <div style={{ maxWidth: '600px', margin: '0 auto', backgroundColor: 'white' }}>
//       <div style={{
//         padding: '16px',
//         borderBottom: '1px solid #e1e8ed',
//         backgroundColor: 'white',
//         position: 'sticky',
//         top: '65px',
//         zIndex: 100
//       }}>
//         <h2 style={{ fontSize: '20px', fontWeight: 'bold', margin: 0 }}>Home</h2>
//       </div>

//       <ThreadComposer />

//       {loading ? (
//         <div style={{ padding: '20px', textAlign: 'center', color: '#657786' }}>
//           Loading threads...
//         </div>
//       ) : (
//         <div>
//           {data?.threads && data.threads.length > 0 ? (
//             data.threads.map(thread => (
//               <ThreadCard key={thread.id} thread={thread} />
//             ))
//           ) : (
//             <div style={{ 
//               padding: '40px 20px', 
//               textAlign: 'center',
//               color: '#657786'
//             }}>
//               No threads yet. Be the first to post!
//             </div>
//           )}
//         </div>
//       )}
//     </div>
//   );
// }








import { useQuery } from '@apollo/client';
import { GET_ALL_THREADS } from '../../graphql/queries';
import ThreadCard from '../Thread/ThreadCard';
import ThreadComposer from '../Thread/ThreadComposer';

export default function Feed() {
  const { data, loading, error } = useQuery(GET_ALL_THREADS, {
    pollInterval: 10000 // Refetch every 10 seconds
  });

  if (error) return (
    <div style={{ 
      padding: '40px 20px', 
      textAlign: 'center', 
      color: '#e0245e',
      backgroundColor: 'white',
      borderRadius: '16px',
      margin: '20px'
    }}>
      <div style={{ fontSize: '48px', marginBottom: '16px' }}>⚠️</div>
      <div style={{ fontSize: '18px', fontWeight: 'bold', marginBottom: '8px' }}>
        Something went wrong
      </div>
      <div style={{ fontSize: '14px', color: '#657786' }}>
        {error.message}
      </div>
    </div>
  );

  return (
    <div style={{ maxWidth: '600px', margin: '0 auto', backgroundColor: 'white', minHeight: '100vh' }}>
      {/* Header */}
      <div style={{
        padding: '16px 20px',
        borderBottom: '1px solid #e1e8ed',
        backgroundColor: 'rgba(255, 255, 255, 0.85)',
        backdropFilter: 'blur(12px)',
        position: 'sticky',
        top: '65px',
        zIndex: 100
      }}>
        <h2 style={{ 
          fontSize: '20px', 
          fontWeight: 'bold', 
          margin: 0,
          color: '#14171a'
        }}>
          Home
        </h2>
      </div>

      <ThreadComposer />

      {loading ? (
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
          <div style={{ marginTop: '16px', color: '#657786', fontSize: '15px' }}>
            Loading threads...
          </div>
        </div>
      ) : (
        <div>
          {data?.threads && data.threads.length > 0 ? (
            data.threads.map(thread => (
              <ThreadCard key={thread.id} thread={thread} />
            ))
          ) : (
            <div style={{ 
              padding: '80px 40px', 
              textAlign: 'center',
              color: '#657786'
            }}>
              <div style={{ fontSize: '64px', marginBottom: '16px' }}>📝</div>
              <div style={{ fontSize: '31px', fontWeight: 'bold', color: '#14171a', marginBottom: '8px' }}>
                No threads yet
              </div>
              <div style={{ fontSize: '15px', color: '#657786', marginBottom: '24px' }}>
                Be the first to post something!
              </div>
            </div>
          )}
        </div>
      )}

      <style>
        {`
          @keyframes spin {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
          }
        `}
      </style>
    </div>
  );
}