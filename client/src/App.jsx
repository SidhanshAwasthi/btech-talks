import Feed from "./components/Feed";

const initialPosts = [
    {id: 1, author: "Sidhansh", college: "JUIT", text: "Ram", likes: 11},
    {id: 2, author: "Akshit", college: "NIT Hamirpur", text: "O ho! khra h?", likes: 1},
    {id: 3, author: "Tanish", college: "IIT Mandi", text: "Beautiful campus.", likes: 5},
    {id: 4, author: "Jai Singh", college: "Galgotias", text: "I love my India. ❤️", likes: 6},
    {id: 5, author: "Priya", college: "Santram College", text: "Mess me kida nikal gya, koi lunch krwado bhai. 😭", likes: 9},
  ];

function App() {
  
  return (
    <>
      <h1>BTech Talks</h1>
      <Feed posts={initialPosts} />
    </>
  )
}

export default App
