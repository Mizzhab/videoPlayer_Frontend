import { faTrash } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import React, { useEffect, useState } from 'react'
import { Button, Modal } from 'react-bootstrap'
import { addCategoryApi, AddVideoCategoryApi, deleteCategoryApi, getAllCategoryApi } from '../services/allApi'
import { toast, ToastContainer } from 'react-toastify'
import VideoCard from './VideoCard'

function Category({categoryVideoProp}) {
  const [show, setShow] = useState(false)
  const [categoryName, setCategoryName] = useState("")
  const [allCategoryDetails, setAllCategoryDetails] = useState([])
  const [addCategoryProp, setAddCategoryProp] = useState({})
  const [deleteCategoryProp, setDeleteCategoryProp] = useState({})
  const [videoCategoryProp, setVideoCategoryProp] = useState({})

  const handleShow =()=>setShow(true)
  const handleClose =()=>{
    setShow(false);handleReset()
  }

  const handleReset=()=>{
    setCategoryName("")
  }
  
  const handleAdd = async()=>{
    if(categoryName==""){
      toast.info('please add a category name')
    }else{
      const reqBody={
        categoryName,
        categoryVideo:[]
      }
      const result = await addCategoryApi(reqBody)
      if(result.status>=200 && result.status<300){
        toast.success('Category Added Successfully')
        setAddCategoryProp(result.data)
        handleClose()
      }else{
        toast.error('Something went wrong')
        handleClose();
      }
    }
  }

  const getAllCategory = async()=>{
    const result = await getAllCategoryApi()
    if(result.status>=200 && result.status<300){
      setAllCategoryDetails(result.data)
    }
  }

  const deleteCategory = async(id)=>{
    const result = await deleteCategoryApi(id)
    if(result.status>=200 && result.status<300){
      setDeleteCategoryProp(result.Body)
    }
  }

  const videoOver =(e)=>{
    e.preventDefault()
  }

  const videoDrop = async(e, categoryDetails)=>{
    const video = JSON.parse(e.dataTransfer.getData("videoDetails"))
    
    if(categoryDetails.categoryVideo.find((item)=>item.id==video.id)){
      toast.warning('This video is already in this category')
    }else{
      categoryDetails.categoryVideo.push(video)
      const result = await AddVideoCategoryApi(categoryDetails.id, categoryDetails)
      if(result.status>=200 && result.status<300){
        toast.success('Video Added successfully')
        setVideoCategoryProp(result.data)
      }else{
        toast.error('something went wrong')
      }
    }
  }

  const videoDrag=(e, video, categoryDetails)=>{
    const details ={
      videoDetails: video,
      categoryDetails
    }
    e.dataTransfer.setData("details", JSON.stringify(details))

  }

  useEffect(()=>{
    getAllCategory();
  },[addCategoryProp, deleteCategoryProp, categoryVideoProp])

  return (
    <>
    <h5>Category</h5>
    <button onClick={handleShow} className='btn btn-warning w-100'>Add Category</button>

    <Modal show={show} onHide={handleClose}>
      <Modal.Header closeButton>
        <Modal.Title>Add Category</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <form className='border p-2 rounded'>
          <input type="text" value={categoryName} className='category-input rounded' style={{width:'100%', height:''}} placeholder='Category Name' onChange={(e)=>{setCategoryName(e.target.value)}}/>
        </form>
      </Modal.Body>
      <Modal.Footer>
        <Button variant='secondary' onClick={handleReset}>reset</Button>
        <Button variant='primary' onClick={handleAdd}>Add</Button>
      </Modal.Footer>
    </Modal>

      {allCategoryDetails.length>0? allCategoryDetails.map((item)=>(<div className='p-4 rounded border mt-4' key={item.id} droppable onDragOver={(e)=>videoOver(e)} onDrop={(e)=>videoDrop(e, item)}>
        <div className='d-flex justify-content-between'>
          <p>{item.categoryName}</p>
          <Button variant='danger' style={{height:'35px'}} onClick={()=>{deleteCategory(item.id)}}><FontAwesomeIcon icon={faTrash}/></Button>
        </div>
        {
          item.categoryVideo?.length>0 && 
          item.categoryVideo.map((video)=>(
            <div draggable onDragStart={(e)=>videoDrag(e, video, item)}><VideoCard video={video} present={true} /></div >
          ))
        }
      </div>
    ))
      :
      <p className='text-info my-4 text-center'>No Category Added yet...</p>}


      <ToastContainer
        position="top-center"
        autoClose={2000}
        theme="colored"
      />  
    </>
  )
}

export default Category