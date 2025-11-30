// import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
// import { ApolloClient, InMemoryCache, ApolloProvider, createHttpLink } from '@apollo/client';
// import { setContext } from '@apollo/client/link/context';
// import { AuthProvider, useAuth } from './context/AuthContext';
// import Navbar from './components/Layout/Navbar';
// import Login from './components/Auth/Login';
// import Signup from './components/Auth/Signup';
// import Feed from './components/Feed/Feed';
// import ThreadView from './components/Thread/ThreadView';

// const httpLink = createHttpLink({
//   uri: 'http://localhost:4000/graphql',
// });

// const authLink = setContext((_, { headers }) => {
//   const token = localStorage.getItem('token');
//   return {
//     headers: {
//       ...headers,
//       authorization: token ? `Bearer ${token}` : '',
//     }
//   };
// });

// const client = new ApolloClient({
//   link: authLink.concat(httpLink),
//   cache: new InMemoryCache(),
// });

// function PrivateRoute({ children }) {
//   const { isAuthenticated, loading } = useAuth();
  
//   if (loading) {
//     return <div style={{ padding: '20px', textAlign: 'center' }}>Loading...</div>;
//   }
  
//   return isAuthenticated ? children : <Navigate to="/login" />;
// }

// function App() {
//   return (
//     <ApolloProvider client={client}>
//       <AuthProvider>
//         <Router>
//           <div style={{ minHeight: '100vh', backgroundColor: '#f7f9fa' }}>
//             <Navbar />
//             <Routes>
//               <Route path="/login" element={<Login />} />
//               <Route path="/signup" element={<Signup />} />
//               <Route path="/" element={
//                 <PrivateRoute>
//                   <Feed />
//                 </PrivateRoute>
//               } />
//               <Route path="/thread/:id" element={
//                 <PrivateRoute>
//                   <ThreadView />
//                 </PrivateRoute>
//               } />
//             </Routes>
//           </div>
//         </Router>
//       </AuthProvider>
//     </ApolloProvider>
//   );
// }

// export default App;











import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { ApolloClient, InMemoryCache, ApolloProvider, createHttpLink } from '@apollo/client';
import { setContext } from '@apollo/client/link/context';
import { AuthProvider, useAuth } from './context/AuthContext';
import Navbar from './components/Layout/Navbar';
import Sidebar from './components/Layout/Sidebar';
import Login from './components/Auth/Login';
import Signup from './components/Auth/Signup';
import Feed from './components/Feed/Feed';
import ThreadView from './components/Thread/ThreadView';
import Profile from './components/Profile/Profile';

const httpLink = createHttpLink({
  uri: 'http://localhost:4000/graphql',
});

const authLink = setContext((_, { headers }) => {
  const token = localStorage.getItem('token');
  return {
    headers: {
      ...headers,
      authorization: token ? `Bearer ${token}` : '',
    }
  };
});

const client = new ApolloClient({
  link: authLink.concat(httpLink),
  cache: new InMemoryCache(),
});

function PrivateRoute({ children }) {
  const { isAuthenticated, loading } = useAuth();
  
  if (loading) {
    return <div style={{ padding: '20px', textAlign: 'center' }}>Loading...</div>;
  }
  
  return isAuthenticated ? children : <Navigate to="/login" />;
}

function MainLayout({ children }) {
  return (
    <div style={{ display: 'flex', maxWidth: '1200px', margin: '0 auto' }}>
      <div style={{ flex: 1 }}>
        {children}
      </div>
      <Sidebar />
    </div>
  );
}

function App() {
  return (
    <ApolloProvider client={client}>
      <AuthProvider>
        <Router>
          <div style={{ minHeight: '100vh', backgroundColor: '#f7f9fa' }}>
            <Navbar />
            <Routes>
              <Route path="/login" element={<Login />} />
              <Route path="/signup" element={<Signup />} />
              <Route path="/" element={
                <PrivateRoute>
                  <MainLayout>
                    <Feed />
                  </MainLayout>
                </PrivateRoute>
              } />
              <Route path="/thread/:id" element={
                <PrivateRoute>
                  <MainLayout>
                    <ThreadView />
                  </MainLayout>
                </PrivateRoute>
              } />
              <Route path="/profile/:username" element={
                <PrivateRoute>
                  <MainLayout>
                    <Profile />
                  </MainLayout>
                </PrivateRoute>
              } />
            </Routes>
          </div>
        </Router>
      </AuthProvider>
    </ApolloProvider>
  );
}

export default App;