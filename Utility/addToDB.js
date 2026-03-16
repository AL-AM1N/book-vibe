const getStoredBook = () => {
    const storedBookSTR = localStorage.getItem("readList");
    
    if(storedBookSTR){
        const storedBookData = JSON.parse(storedBookSTR);   
        console.log(storedBookData);
        return storedBookData;
    }

    else{
        return[];
    }
}

const addToStoredDB = (id) => {
    //console.log(id);
    const storedBookData = getStoredBook();

    if(storedBookData.includes(id)) {
        alert("This data is already stored!")
    }

    else{
        storedBookData.push(id);
        const data = JSON.stringify(storedBookData);
        localStorage.setItem("readList",data);
    }

}


export {getStoredBook, addToStoredDB}


// const getStoredBook = () => {
//     const storedBookSTR = localStorage.getItem("readList");
//     const storedBookData = JSON.parse(storedBookSTR);

//     if(storedBookData){

//         return storedBookData;
//     }

//     else{
//         return[];
//     }
// }

// const addToStoredDB = id => {
//     const storedBookData = getStoredBook();

//     if(storedBookData.includes(id)){
//         alert("Data already exist!")
//     }

//     else{
//         storedBookData.push(id);

//         const data = JSON.stringify(storedBookData);
//         localStorage.setItem("readList", data);
//     }
// }

// export {addToStoredDB, getStoredBook}