import React from 'react'
import { useLoaderData, useParams } from 'react-router'
import { addToStoredDB } from '../../../Utility/addToDB';

const BookDetails = () => {
    const { id } = useParams()
    //console.log(id);
    const data = useLoaderData();
    const singleData = data.find(book => book.bookId == id);
    const { image, bookName } = singleData;
    //console.log(singleData);

    const handleMarkAsRead = id => {
        addToStoredDB(id);
    }


    return (
        <>
            <div className='flex'>
                <div>
                    <img className="h-96" src={image} alt="" />

                    <div className='gap-2'>
                    <button onClick={()=>handleMarkAsRead(id)} className="btn btn-primary m-2">Mark as Read</button>
                    <button className="btn btn-secondary m-2">Add to wish List</button>
                    </div>
                </div>

                <div><h1>{bookName}</h1></div>
            </div>

        </>
    )
}

export default BookDetails
