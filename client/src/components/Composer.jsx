import {useState} from "react";

function Composer({onAddPost}) {
    const [text, setText] = useState("");
    function handleSubmit(e) {
        e.preventDefault();
        if(text.trim() === "") {
            setText("");
            return;
        }
        onAddPost(text);
        setText("");
    }
    return (
        <form onSubmit={handleSubmit}>
            <textarea value={text} onChange={(e) => setText(e.target.value)}></textarea>
            <button type="submit">Post</button>
        </form>
    )
}

export default Composer;