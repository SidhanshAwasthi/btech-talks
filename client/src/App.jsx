import {useState} from "react";
import Feed from "./components/Feed";
import Composer from "./components/Composer";

const initialPosts = [
    {id: 1, author: "Sidhansh", college: "JUIT", text: "Ram", likes: 11},
    {id: 2, author: "Akshit", college: "NIT Hamirpur", text: "O ho! khra h?", likes: 1},
    {id: 3, author: "Tanish", college: "IIT Mandi", text: "Beautiful campus.", likes: 5},
    {id: 4, author: "Jai Singh", college: "Galgotias", text: "I love my India. ❤️", likes: 6},
    {id: 5, author: "Priya", college: "Santram College", text: "Mess me kida nikal gya, koi lunch krwado bhai. 😭", likes: 9},
  ];

function App() {
  const [posts, setPosts] = useState(initialPosts);
  function handleLike(id) {
    const updatedPosts = posts.map((post) => {
      if (post.id === id) {
        return {...post, likes: post.likes + 1}
      }
      else return post
    })
    setPosts(updatedPosts)
  }

  function handleAddPost(text) {
    const newPost = {id: crypto.randomUUID(), author: "Aryan", 
      college: "NIT Trichi", text, likes: 0} 
      // [text: text] same tha islie simple [text] likh skte h
    setPosts([newPost, ...posts])
  }

  return (
    <>
      <h1>BTech Talks</h1>
      <Composer onAddPost={handleAddPost}/>
      <Feed posts={posts} onLike={handleLike} />
    </>
  )
}

export default App
