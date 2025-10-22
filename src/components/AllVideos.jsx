import React, { useEffect, useState } from 'react'
import VideoCard from './VideoCard'
import { AddVideoCategoryApi, getAllVideoApi } from '../services/allApi'
import { toast } from 'react-toastify'

function AllVideos({addStatus, setCategoryVideoProp}) {
    const [allVideoDetails, setAllVideoDetails] = useState([])
    const [deleteVideoProp, setDeleteVideoProp] = useState({})

    const getAllVideo = async ()=>{
        const result = await getAllVideoApi()
        if(result.status>=200 && result.status<300){
            setAllVideoDetails(result.data)
        }
    }

    const videoOver = (e)=>{
        e.preventDefault()
    }

    const videoDrop = async(e)=>{
        const details = JSON.parse(e.dataTransfer.getData("details"))
        const {videoDetails, categoryDetails} = details

        const newArray = categoryDetails.categoryVideo.filter((item)=>item.id != videoDetails.id)
        const videoName = categoryDetails.categoryVideo.find((item)=>item.id == videoDetails.id)?.caption;
        const categoryName = categoryDetails.categoryName

        const reqBody={
            categoryName: categoryDetails.categoryName,
            categoryVideo: newArray,
            id: categoryDetails.id
        }

        
        const result = await AddVideoCategoryApi(categoryDetails.id, reqBody)
        if(result.status>=200 && result.status<300){
            toast.success(`${videoName} removed from ${categoryName}`)
            setCategoryVideoProp(result.data)
        }
    }

    useEffect(()=>{
        getAllVideo();
    },[addStatus, deleteVideoProp])

  return (
    <div className='container-fluid' droppable onDragOver={(e)=>videoOver(e)} onDrop={(e)=>videoDrop(e)}>
        <div className='row'>
            {allVideoDetails.map((item)=>(<div className="col-md-3 p-3"  key={item.id}>
                <VideoCard video = {item} setDeleteVideoProp = {setDeleteVideoProp}/>
            </div>))}
        </div>
    </div>
  )
}

export default AllVideos