import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useQuery, useMutation } from '@apollo/client';
import { GET_THREAD } from '../../graphql/queries';
import { CREATE_REPLY } from '../../graphql/mutations';
import ReplyCard from '../Reply/ReplyCard';

export default function ThreadView() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [replyContent, setReplyContent] = useState('');

  const { data, loading, error } = useQuery(GET_THREAD, {
    variables: { id }
  });

  const [createReply, { loading: replyLoading }] = useMutation(CREATE_REPLY, {
    refetchQueries: [{ query: GET_THREAD, variables: { id } }],
    onCompleted: () => {
      setReplyContent('');
    }
  });

  const handleReply = (e) => {
    e.preventDefault();
    if (replyContent.trim()) {
      createReply({ variables: { threadId: id, content: replyContent } });
    }
  };

  if (loading) return <div style={{ padding: '20px', textAlign: 'center' }}>Loading...</div>;
  if (error) return <div style={{ padding: '20px', color: 'red' }}>Error: {error.message}</div>;
  if (!data?.thread) return <div style={{ padding: '20px' }}>Thread not found</div>;

  const thread = data.thread;

  const formatDate = (dateString) => {
    const date = new Date(parseInt(dateString));
    return date.toLocaleString('en-US', { 
      month: 'short', 
      day: 'numeric', 
      year: 'numeric',
      hour: 'numeric',
      minute: '2-digit'
    });
  };

  return (
    <div style={{ maxWidth: '600px', margin: '0 auto', backgroundColor: 'white' }}>
      <div style={{
        padding: '16px',
        borderBottom: '1px solid #e1e8ed',
        display: 'flex',
        alignItems: 'center',
        gap: '20px'
      }}>
        <button
          onClick={() => navigate('/')}
          style={{
            border: 'none',
            background: 'none',
            fontSize: '20px',
            cursor: 'pointer'
          }}
        >
          ←
        </button>
        <h2 style={{ fontSize: '20px', fontWeight: 'bold', margin: 0 }}>Thread</h2>
      </div>

      <div style={{ padding: '16px', borderBottom: '1px solid #e1e8ed' }}>
        <div style={{ display: 'flex', gap: '12px', marginBottom: '12px' }}>
          <img
            src={thread.author.avatar}
            alt={thread.author.displayName}
            style={{ width: '48px', height: '48px', borderRadius: '50%' }}
          />
          <div>
            <div style={{ fontWeight: 'bold', color: '#14171a' }}>
              {thread.author.displayName}
            </div>
            <div style={{ color: '#657786' }}>
              @{thread.author.username}
            </div>
          </div>
        </div>

        <div style={{ 
          fontSize: '23px', 
          lineHeight: '1.5',
          color: '#14171a',
          marginBottom: '16px',
          whiteSpace: 'pre-wrap',
          wordBreak: 'break-word'
        }}>
          {thread.content}
        </div>

        <div style={{ color: '#657786', fontSize: '15px', marginBottom: '16px' }}>
          {formatDate(thread.createdAt)}
        </div>

        <div style={{ 
          display: 'flex', 
          gap: '40px',
          padding: '16px 0',
          borderTop: '1px solid #e1e8ed',
          borderBottom: '1px solid #e1e8ed'
        }}>
          <div>
            <span style={{ fontWeight: 'bold', color: '#14171a' }}>{thread.retweetsCount}</span>
            <span style={{ color: '#657786', marginLeft: '4px' }}>Retweets</span>
          </div>
          <div>
            <span style={{ fontWeight: 'bold', color: '#14171a' }}>{thread.likesCount}</span>
            <span style={{ color: '#657786', marginLeft: '4px' }}>Likes</span>
          </div>
        </div>
      </div>

      <div style={{ padding: '16px', borderBottom: '1px solid #e1e8ed' }}>
        <form onSubmit={handleReply}>
          <textarea
            value={replyContent}
            onChange={(e) => setReplyContent(e.target.value)}
            placeholder="Post your reply"
            maxLength={280}
            style={{
              width: '100%',
              minHeight: '60px',
              padding: '12px',
              fontSize: '15px',
              border: '1px solid #e1e8ed',
              borderRadius: '8px',
              outline: 'none',
              resize: 'none',
              fontFamily: 'inherit'
            }}
          />
          
          <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '12px' }}>
            <button
              type="submit"
              disabled={!replyContent.trim() || replyLoading}
              style={{
                padding: '10px 24px',
                backgroundColor: replyContent.trim() && !replyLoading ? '#1da1f2' : '#aaa',
                color: 'white',
                border: 'none',
                borderRadius: '24px',
                fontWeight: 'bold',
                fontSize: '15px',
                cursor: replyContent.trim() && !replyLoading ? 'pointer' : 'not-allowed'
              }}
            >
              {replyLoading ? 'Replying...' : 'Reply'}
            </button>
          </div>
        </form>
      </div>

      <div>
        {thread.replies && thread.replies.map(reply => (
          <ReplyCard key={reply.id} reply={reply} />
        ))}
      </div>
    </div>
  );
}