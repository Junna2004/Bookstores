 import './index.css'
 import RangeSlider from 'react-range-slider-input';
 import 'react-range-slider-input/dist/style.css';
 import { TfiSearch } from "react-icons/tfi";
import Header from '../Header';
import BookItem from '../BookItem';
import { useState,useEffect } from 'react';
import {Oval} from "react-loader-spinner"
 const BookList=()=>{
    const [bookList,setBookList]=useState([]);
    const [isLoading,setISLoading]=useState(true);
    const [userInput,setUserInput]=useState("")
    useEffect(()=>{
        const getBookList=async()=>{
            const apiUrl="https://www.jsonkeeper.com/b/NGMHV"
            const response=await fetch(apiUrl)
            const fetchedData=await response.json()
            setBookList(fetchedData)
            setISLoading(false)
          
            

        };
        getBookList();
    },[])
   const onChangeSearchInput=(event)=>{
    setUserInput(event.target.value)

    }
    const renderLoadingView=()=>{
        return (
        <div style={{display:"flex",height:"100vh",width:"100vw",justifyContent:"center",alignItems:"center"}}>
            <Oval color="blue" secondaryColor="blue"/>
        </div>)
    }
    const renderBookListView=()=>{
        return (
            <ul className="ul">
                {searchBooks.map((eachObj)=>(
                    <BookItem key={eachObj.uniqueId} bookObj={eachObj}/>
                    ))}
            </ul>
 
        )
        
    }
    const searchBooks= bookList.filter((eachObj)=>{
        return eachObj.title.toLowerCase().includes(userInput.toLowerCase())
    })
    return (
        <div>
            <Header/>
            
            <div className="search-input-cont">
                 <input className="search-input" type="search" placeholder="Search Books" id="searchInput" value={userInput} onChange={onChangeSearchInput}/>
                 <button className="search-btn"><TfiSearch className="search-icon" /></button>
            </div>
           

            {isLoading ?  renderLoadingView() : renderBookListView()}
            
        </div>
    )
 }
 export default BookList