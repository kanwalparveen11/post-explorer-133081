import { useState, useEffect } from 'react'
import PostCard from './components/PostCard' // Component import kiya
import './App.css'

function App() {
    const [posts, setPosts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        fetch('https://jsonplaceholder.typicode.com/posts')
            .then((response) => {
                if (!response.ok) {
                    throw new Error('Something went wrong while fetching posts');
                }
                return response.json();
            })
            .then((data) => {
                setPosts(data);
                setLoading(false);
            })
            .catch((err) => {
                setError(err.message);
                setLoading(false);
            });
    }, []);

    if (loading) return <div className="message"><h1>Loading posts...</h1></div>;
    if (error) return <div className="message" style={{color: 'red'}}><h1>Error: {error}</h1></div>;

    return (
        <div className="App">
            <h1 style={{textAlign: 'center'}}>Post Explorer</h1>
            <div className="post-list" style={{ maxWidth: '800px', margin: '0 auto' }}>
                {posts.map((post) => (
                    // Requirement: Use PostCard component and pass post as props
                    <PostCard key={post.id} post={post} />
                ))}
            </div>
        </div>
    );
}

export default App;