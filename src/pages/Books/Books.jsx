import React, { Suspense } from 'react'
import Book from '../Book/Book';

// const fetchBooks = async() => {
//     const res = await fetch("https://raw.githubusercontent.com/ProgrammingHero1/boi-poka-Book-Vibe-Resources/refs/heads/main/data/booksData.json");

//     return res.json();
// }

function Books({data}) {

    // const booksPromise = fetchBooks();
    
  return (
    <div className='pb-5'>
        <h1 className='text-3xl text-center font-bold p-5'>Books</h1>
      <Suspense fallback={
        <span className="loading loading-bars loading-xl mx-auto"></span>}>
      <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5'>
        {
        data.map(singleBook => <Book key={singleBook.bookId} singleBook={singleBook}></Book>)
      }
      </div>
      </Suspense>
    </div>
  )
}

export default Books
