import React, { use } from 'react'
import { IoIosStarHalf } from "react-icons/io";
import { Link } from 'react-router';

function Book({ singleBook }) {

    const { bookId, bookName, image, rating, category } = singleBook;

    // const data = use(booksPromise);
    //console.log(data);
    return (
        <Link to={`/bookDetails/${bookId}`}>
            <div className="card bg-base-100 w-96 shadow-sm border p-5">
                <figure className='bg-gray-50 w-2/3 mx-auto '>
                    <img
                        className='h-40 p-2'
                        src={image}
                        alt="Shoes" />
                </figure>
                <div className="card-body">
                    <h2 className="card-title">
                        {bookName}
                        <div className="badge badge-secondary">NEW</div>
                    </h2>
                    <p>A card component has a figure, a body part, and inside body there are title and actions parts</p>
                    <div className="card-actions justify-end">
                        <div className="badge badge-outline">{category}</div>
                        <div className="badge badge-outline">{rating}<IoIosStarHalf></IoIosStarHalf></div>
                    </div>
                </div>
            </div>

        </Link>
    )
}

export default Book
