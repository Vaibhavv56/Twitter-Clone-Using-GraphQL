// // import express from 'express';
// // import { ApolloServer } from '@apollo/server';
// // import { expressMiddleware } from '@apollo/server/express4';
// // import cors from 'cors';
// // import mongoose from 'mongoose';
// // import dotenv from 'dotenv';
// // import { typeDefs } from './graphql/typeDefs.js';
// // import { userResolvers } from './graphql/resolvers/userResolvers.js';
// // import { threadResolvers } from './graphql/resolvers/threadResolvers.js';
// // import { replyResolvers } from './graphql/resolvers/replyResolvers.js';
// // import { authenticateToken } from './middleware/auth.js';
// // import safetyEngine from './middleware/safetyEngine.js';

// // dotenv.config();

// // const app = express();
// // const PORT = process.env.PORT || 4000;

// // // Middleware
// // app.use(cors());
// // app.use(express.json());

// // // MongoDB connection
// // mongoose.connect(process.env.MONGODB_URI)
// //   .then(() => console.log('✓ MongoDB connected'))
// //   .catch(err => console.error('MongoDB connection error:', err));

// // // Merge resolvers
// // const resolvers = {
// //   Query: {
// //     ...userResolvers.Query,
// //     ...threadResolvers.Query
// //   },
// //   Mutation: {
// //     ...userResolvers.Mutation,
// //     ...threadResolvers.Mutation,
// //     ...replyResolvers.Mutation
// //   },
// //   User: userResolvers.User,
// //   Thread: {
// //     ...threadResolvers.Thread,
// //     ...replyResolvers.Thread
// //   },
// //   Reply: replyResolvers.Reply
// // };

// // // Apollo Server setup
// // const server = new ApolloServer({
// //   typeDefs,
// //   resolvers,
// //   introspection: true,
// //   plugins: [
// //     {
// //       async requestDidStart() {
// //         return {
// //           async didResolveOperation(requestContext) {
// //             const query = requestContext.request.query;
// //             if (query) {
// //               console.log('\n' + '='.repeat(60));
// //               console.log('GraphQL Operation:', requestContext.operationName);
// //               console.log('='.repeat(60));
// //             }
// //           }
// //         };
// //       }
// //     }
// //   ]
// // });

// // await server.start();

// // // Safety Engine Middleware (applied before GraphQL)
// // app.use('/graphql', async (req, res, next) => {
// //   if (req.body && req.body.query) {
// //     const validation = await safetyEngine.validateQuery(req);
    
// //     if (!validation.allowed) {
// //       return res.status(429).json({
// //         errors: [{
// //           message: validation.reason,
// //           extensions: {
// //             code: 'QUERY_BLOCKED',
// //             details: validation.details,
// //             riskScore: validation.riskScore,
// //             retryAfter: validation.retryAfter
// //           }
// //         }]
// //       });
// //     }
    
// //     // Attach analysis to request for logging
// //     req.safetyAnalysis = validation.analysis;
// //   }
  
// //   next();
// // });

// // // GraphQL endpoint
// // app.use('/graphql', expressMiddleware(server, {
// //   context: async ({ req }) => {
// //     const user = authenticateToken(req);
// //     return { user, safetyAnalysis: req.safetyAnalysis };
// //   }
// // }));

// // // Health check endpoint
// // app.get('/health', (req, res) => {
// //   res.json({ 
// //     status: 'ok',
// //     safetyEngine: safetyEngine.getStats(),
// //     timestamp: new Date().toISOString()
// //   });
// // });

// // // Safety Engine stats endpoint
// // app.get('/safety-stats', (req, res) => {
// //   res.json(safetyEngine.getStats());
// // });

// // app.listen(PORT, () => {
// //   console.log(`\n🚀 Server running on http://localhost:${PORT}`);
// //   console.log(`📊 GraphQL endpoint: http://localhost:${PORT}/graphql`);
// //   console.log(`🔒 Safety Engine: ACTIVE`);
// //   console.log(`   - Max Query Depth: ${process.env.MAX_QUERY_DEPTH || 5}`);
// //   console.log(`   - Max Complexity: ${process.env.MAX_QUERY_COMPLEXITY || 1000}`);
// //   console.log(`   - Ollama URL: ${process.env.OLLAMA_URL || 'http://localhost:11434'}`);
// // });












// import express from 'express';
// import { ApolloServer } from '@apollo/server';
// import { expressMiddleware } from '@apollo/server/express4';
// import cors from 'cors';
// import mongoose from 'mongoose';
// import dotenv from 'dotenv';
// import multer from 'multer';
// import { typeDefs } from './graphql/typeDefs.js';
// import { userResolvers } from './graphql/resolvers/userResolvers.js';
// import { threadResolvers } from './graphql/resolvers/threadResolvers.js';
// import { replyResolvers } from './graphql/resolvers/replyResolvers.js';
// import { authenticateToken } from './middleware/auth.js';
// import safetyEngine from './middleware/safetyEngine.js';
// import uploadService from './services/uploadService.js';

// dotenv.config();

// const app = express();
// const PORT = process.env.PORT || 4000;

// // Middleware
// app.use(cors());
// app.use(express.json({ limit: '50mb' }));
// app.use(express.urlencoded({ limit: '50mb', extended: true }));

// // Multer for handling multipart/form-data
// const upload = multer({ storage: multer.memoryStorage() });

// // MongoDB connection
// mongoose.connect(process.env.MONGODB_URI)
//   .then(() => console.log('✓ MongoDB connected'))
//   .catch(err => console.error('MongoDB connection error:', err));

// // Merge resolvers
// const resolvers = {
//   Query: {
//     ...userResolvers.Query,
//     ...threadResolvers.Query
//   },
//   Mutation: {
//     ...userResolvers.Mutation,
//     ...threadResolvers.Mutation,
//     ...replyResolvers.Mutation
//   },
//   User: userResolvers.User,
//   Thread: {
//     ...threadResolvers.Thread,
//     ...replyResolvers.Thread
//   },
//   Reply: replyResolvers.Reply
// };

// // Apollo Server setup
// const server = new ApolloServer({
//   typeDefs,
//   resolvers,
//   introspection: true,
//   plugins: [
//     {
//       async requestDidStart() {
//         return {
//           async didResolveOperation(requestContext) {
//             const query = requestContext.request.query;
//             if (query) {
//               console.log('\n' + '='.repeat(60));
//               console.log('GraphQL Operation:', requestContext.operationName);
//               console.log('='.repeat(60));
//             }
//           }
//         };
//       }
//     }
//   ]
// });

// await server.start();

// // Safety Engine Middleware (applied before GraphQL)
// app.use('/graphql', async (req, res, next) => {
//   if (req.body && req.body.query) {
//     const validation = await safetyEngine.validateQuery(req);
    
//     if (!validation.allowed) {
//       return res.status(429).json({
//         errors: [{
//           message: validation.reason,
//           extensions: {
//             code: 'QUERY_BLOCKED',
//             details: validation.details,
//             riskScore: validation.riskScore,
//             retryAfter: validation.retryAfter
//           }
//         }]
//       });
//     }
    
//     // Attach analysis to request for logging
//     req.safetyAnalysis = validation.analysis;
//   }
  
//   next();
// });

// // GraphQL endpoint
// app.use('/graphql', expressMiddleware(server, {
//   context: async ({ req }) => {
//     const user = authenticateToken(req);
//     return { user, safetyAnalysis: req.safetyAnalysis };
//   }
// }));

// // Upload endpoint
// app.post('/upload', upload.single('file'), async (req, res) => {
//   try {
//     const token = req.headers.authorization?.split(' ')[1];
//     if (!token) {
//       return res.status(401).json({ error: 'Not authenticated' });
//     }

//     if (!req.file) {
//       return res.status(400).json({ error: 'No file provided' });
//     }

//     // Convert buffer to base64
//     const base64String = `data:${req.file.mimetype};base64,${req.file.buffer.toString('base64')}`;
    
//     const result = await uploadService.uploadImage(base64String);
    
//     res.json(result);
//   } catch (error) {
//     console.error('Upload error:', error);
//     res.status(500).json({ error: 'Upload failed' });
//   }
// });

// // Health check endpoint
// app.get('/health', (req, res) => {
//   res.json({ 
//     status: 'ok',
//     safetyEngine: safetyEngine.getStats(),
//     timestamp: new Date().toISOString()
//   });
// });

// // Safety Engine stats endpoint
// app.get('/safety-stats', (req, res) => {
//   res.json(safetyEngine.getStats());
// });

// app.listen(PORT, () => {
//   console.log(`\n🚀 Server running on http://localhost:${PORT}`);
//   console.log(`📊 GraphQL endpoint: http://localhost:${PORT}/graphql`);
//   console.log(`📤 Upload endpoint: http://localhost:${PORT}/upload`);
//   console.log(`🔒 Safety Engine: ACTIVE`);
//   console.log(`   - Max Query Depth: ${process.env.MAX_QUERY_DEPTH || 5}`);
//   console.log(`   - Max Complexity: ${process.env.MAX_QUERY_COMPLEXITY || 1000}`);
//   console.log(`   - Ollama URL: ${process.env.OLLAMA_URL || 'http://localhost:11434'}`);
// });












import express from 'express';
import { ApolloServer } from '@apollo/server';
import { expressMiddleware } from '@apollo/server/express4';
import cors from 'cors';
import mongoose from 'mongoose';
import dotenv from 'dotenv';
import multer from 'multer';
import { typeDefs } from './graphql/typeDefs.js';
import { userResolvers } from './graphql/resolvers/userResolvers.js';
import { threadResolvers } from './graphql/resolvers/threadResolvers.js';
import { replyResolvers } from './graphql/resolvers/replyResolvers.js';
import { authenticateToken } from './middleware/auth.js';
import safetyEngine from './middleware/safetyEngine.js';
import uploadService from './services/uploadService.js';


dotenv.config();

const app = express();
const PORT = process.env.PORT || 4000;

// Middleware
app.use(cors());
app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ limit: '50mb', extended: true }));

// Multer for handling multipart/form-data
const upload = multer({ storage: multer.memoryStorage() });

// MongoDB connection
mongoose.connect(process.env.MONGODB_URI)
  .then(() => console.log('✓ MongoDB connected'))
  .catch(err => console.error('MongoDB connection error:', err));

// Merge resolvers - ensure no duplicate fields
const resolvers = {
  Query: {
    ...userResolvers.Query,
    ...threadResolvers.Query
  },
  Mutation: {
    ...userResolvers.Mutation,
    ...threadResolvers.Mutation,
    ...replyResolvers.Mutation
  },
  User: {
    ...userResolvers.User
  },
  Thread: {
    ...threadResolvers.Thread,
    ...replyResolvers.Thread
  },
  Reply: {
    ...replyResolvers.Reply
  }
};

// Apollo Server setup
const server = new ApolloServer({
  typeDefs,
  resolvers,
  introspection: true,
  plugins: [
    {
      async requestDidStart() {
        return {
          async didResolveOperation(requestContext) {
            const query = requestContext.request.query;
            if (query) {
              console.log('\n' + '='.repeat(60));
              console.log('GraphQL Operation:', requestContext.operationName);
              console.log('='.repeat(60));
            }
          }
        };
      }
    }
  ]
});

await server.start();

// Safety Engine Middleware (applied before GraphQL)
app.use('/graphql', async (req, res, next) => {
  if (req.body && req.body.query) {
    const validation = await safetyEngine.validateQuery(req);
    
    if (!validation.allowed) {
      return res.status(429).json({
        errors: [{
          message: validation.reason,
          extensions: {
            code: 'QUERY_BLOCKED',
            details: validation.details,
            riskScore: validation.riskScore,
            retryAfter: validation.retryAfter
          }
        }]
      });
    }
    
    // Attach analysis to request for logging
    req.safetyAnalysis = validation.analysis;
  }
  
  next();
});

// GraphQL endpoint
app.use('/graphql', expressMiddleware(server, {
  context: async ({ req }) => {
    const user = authenticateToken(req);
    return { user, safetyAnalysis: req.safetyAnalysis };
  }
}));

// Upload endpoint
app.post('/upload', upload.single('file'), async (req, res) => {
  try {
    const token = req.headers.authorization?.split(' ')[1];
    if (!token) {
      return res.status(401).json({ error: 'Not authenticated' });
    }

    if (!req.file) {
      return res.status(400).json({ error: 'No file provided' });
    }

    // Convert buffer to base64
    const base64String = `data:${req.file.mimetype};base64,${req.file.buffer.toString('base64')}`;
    
    const result = await uploadService.uploadImage(base64String);
    
    res.json(result);
  } catch (error) {
    console.error('Upload error:', error);
    res.status(500).json({ error: 'Upload failed' });
  }
});

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({ 
    status: 'ok',
    safetyEngine: safetyEngine.getStats(),
    timestamp: new Date().toISOString()
  });
});

// Safety Engine stats endpoint
app.get('/safety-stats', (req, res) => {
  res.json(safetyEngine.getStats());
});

app.listen(PORT, () => {
  console.log(`\n🚀 Server running on http://localhost:${PORT}`);
  console.log(`📊 GraphQL endpoint: http://localhost:${PORT}/graphql`);
  console.log(`📤 Upload endpoint: http://localhost:${PORT}/upload`);
  console.log(`🔒 Safety Engine: ACTIVE`);
  console.log(`   - Max Query Depth: ${process.env.MAX_QUERY_DEPTH || 5}`);
  console.log(`   - Max Complexity: ${process.env.MAX_QUERY_COMPLEXITY || 1000}`);
  console.log(`   - Ollama URL: ${process.env.OLLAMA_URL || 'http://localhost:11434'}`);
});