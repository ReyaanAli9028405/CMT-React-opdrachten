import { useState } from "react";
import Book from "./Book";
import BookCounter from "./BookCounter";

const Bookkist = () => {

    //maak een useState met book en setBooks
    const [book,setBooks] = useState([
        {title: 'book1',author:'reyaan', image: "./images/book-1.png"},
      {title: 'book2',author:'reyaan',image: "./images/book-1.png"},
      {title: 'book3',author:'reyaan',image: "./images/book-1.png"},
    ])
    return ( 
        <section>

            <BookCounter aantal={book.length}/>
            {/* <Book title="idiot" author="reyaan" image="./images/book-1.png"/>
        <Book title="idiot" author="reyaan" image="./images/book-2.png"/>
        <Book title="idiot" author="reyaan" image="./images/book-3.png"/> */}

        
        {book.map((b)=> (
            <Book title={b.title} author = {b.author} image={b.image} />
        ))}
        </section>
     );
}
 
export default Bookkist;