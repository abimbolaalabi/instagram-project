 import "./Post.css"
 const Post = ({ post }) => {
  return (
    <div className="post">
      <div className="post-header">
        <img src={post.author.profileImage} alt={post.author.name} className="post-author-image" />
        <div className="post-author-info">
          <p className="post-author-name">{post.author.name}</p>
          <p className="post-timestamp">{post.timestamp}</p>
        </div>
        <div className="post-options">
          <Icon icon="mdi:dots-horizontal" />
        </div>
      </div>
      <div className="post-content">
        <p className="post-text">{post.text}</p>
        {post.imageUrl && <img src={post.imageUrl} alt="Post media" className="post-image" />}
      </div>
      <div className="post-actions">
        <div className="action-button">
          <Icon icon="mdi:thumb-up-outline" />
          <span>Like</span>
        </div>
        <div className="action-button">
          <Icon icon="mdi:comment-outline" />
          <span>Comment</span>
        </div>
        <div className="action-button">
          <Icon icon="mdi:share-outline" />
          <span>Share</span>
        </div>
      </div>
    </div>
  );
};
export default Post;