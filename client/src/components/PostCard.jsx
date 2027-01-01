function PostCard({post}) {
    return (
        <div>
            <h3>{post.author}</h3>
            <p>{post.college}</p>
            <p>{post.text}</p>
            <button>❤️ {post.likes}</button>
        </div>
    )
}

export default PostCard;