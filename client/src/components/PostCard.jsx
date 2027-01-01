function PostCard({post, onLike}) {
    return (
        <div>
            <h3>{post.author}</h3>
            <p>{post.college}</p>
            <p>{post.text}</p>
            <button onClick= {() => onLike(post.id)}>❤️ {post.likes}</button>
        </div>
    )
}

export default PostCard;