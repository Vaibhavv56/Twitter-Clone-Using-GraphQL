import { useMutation } from '@apollo/client';
import { LIKE_REPLY } from '../../graphql/mutations';

export default function ReplyCard({ reply }) {
  const [likeReply] = useMutation(LIKE_REPLY);

  const handleLike = () => {
    likeReply({ variables: { replyId: reply.id } });
  };

  const formatDate = (dateString) => {
    const date = new Date(parseInt(dateString));
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  };

  return (
    <div style={{
      borderBottom: '1px solid #e1e8ed',
      padding: '16px',
      backgroundColor: 'white'
    }}>
      <div style={{ display: 'flex', gap: '12px' }}>
        <img
          src={reply.author.avatar}
          alt={reply.author.displayName}
          style={{
            width: '48px',
            height: '48px',
            borderRadius: '50%',
            flexShrink: 0
          }}
        />

        <div style={{ flex: 1 }}>
          <div style={{ display: 'flex', gap: '8px', alignItems: 'center', marginBottom: '4px' }}>
            <span style={{ fontWeight: 'bold', color: '#14171a' }}>
              {reply.author.displayName}
            </span>
            <span style={{ color: '#657786' }}>
              @{reply.author.username}
            </span>
            <span style={{ color: '#657786' }}>·</span>
            <span style={{ color: '#657786' }}>
              {formatDate(reply.createdAt)}
            </span>
          </div>

          <div style={{ 
            color: '#14171a', 
            fontSize: '15px', 
            lineHeight: '1.5',
            marginBottom: '12px',
            whiteSpace: 'pre-wrap',
            wordBreak: 'break-word'
          }}>
            {reply.content}
          </div>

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
            onClick={handleLike}
          >
            ❤️ {reply.likesCount}
          </button>
        </div>
      </div>
    </div>
  );
}