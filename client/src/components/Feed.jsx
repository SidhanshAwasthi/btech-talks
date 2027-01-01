import PostCard from "./PostCard";

function Feed({posts, onLike}) {
    return(
        <div>
            {posts.map((post) => <PostCard key={post.id} post={post} onLike={onLike} />)}
        </div>
    )
}

export default Feed;