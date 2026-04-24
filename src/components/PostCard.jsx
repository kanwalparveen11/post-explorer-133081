import React from 'react';

const PostCard = ({ post }) => {
    return (
        <div style={{ border: '1px solid #ddd', borderRadius: '8px', padding: '15px', margin: '10px', backgroundColor: '#f9f9f9' }}>
            <p><strong>ID:</strong> {post.id}</p>
            <p><strong>User ID:</strong> {post.userId}</p>
            <h3 style={{ textTransform: 'capitalize' }}>{post.title}</h3>
            <p>{post.body}</p>
        </div>
    );
};

export default PostCard;