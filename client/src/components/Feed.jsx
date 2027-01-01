import PostCard from "./PostCard";

function Feed({posts}) {
    return(
        <div>
            {posts.map((post) => <PostCard key={post.id} post={post} />)}
        </div>
    )
}

export default Feed;