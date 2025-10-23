import { faCloudArrowUp, faFilm } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import React, { useState } from 'react'
import { Button} from 'react-bootstrap';
import Modal from 'react-bootstrap/Modal';
import { toast, ToastContainer } from 'react-toastify';
import { addVideoApi } from '../services/allApi';

function AddVideo({setAddStatus}) {
  const [show, setShow] = useState(false);
  const[videoDetails, setVideoDetails] = useState({
    caption:'',
    imageUrl:'',
    embedLink:''
  })


  const handleOpen=()=> {setShow(true)}
  const handleClose=()=>{setShow(false)}
  
  const handleReset = ()=>{
    setVideoDetails({
      caption:'',
      imageUrl:'',
      embedLink:''
    })
  }

  const handleAdd = async ()=>{
    const {caption, imageUrl, embedLink} = videoDetails

    if(!caption || !imageUrl || !embedLink){
      toast.info('please fill the form completely')
    }else{
      if(embedLink.startsWith('https://www.youtube.com/watch?')){
        const link = embedLink.slice(32,43)
        const emlink = 'https://www.youtube.com/embed/'+link
        const result = await addVideoApi({caption, imageUrl, embedLink: emlink})
        if( result.status >=200 && result.status<300){
          toast.success('Video Added Successfully')
          setAddStatus(result.data)
          setTimeout(()=>{
            handleClose(), handleReset()
          }, 2700)
        }
      }else if(embedLink.startsWith('https://youtu.be/')){
        const link = embedLink.slice(17,28)
        const emlink = `https://www.youtube.com/embed/${link}`
        const result = await addVideoApi({caption, imageUrl, embedLink: emlink})
        if(result.status >=200 && result.status<300){
          toast.success('Video Added Successfully')
          setAddStatus(result.data)
          setTimeout(()=>{
            handleClose(), handleReset()
          },2700)
        }
      }else if(embedLink.startsWith('https://www.youtube.com/embed/')){
        const link = embedLink.slice(-31,-20)
        const emlink = 'https://www.youtube.com/embed/'+link
        const result = await addVideoApi({caption, imageUrl, embedLink: emlink})
        if(result.status >=200 && result.status<300){
          toast.success('Video Added Successfully')
          setAddStatus(result.data)
          setTimeout(()=>{
            handleClose(), handleReset()
          },2700)
        }
      }else{
        toast.error('Invalid Video link')
      }
    }
  }

  return (
    <>
      <div>
        <h5 className=''><span className='d-none d-md-inline me-3'>Upload new Video</span><FontAwesomeIcon icon={faCloudArrowUp} onClick={handleOpen} /></h5>
      </div>
      <Modal show={show} onHide={handleClose}>
        <Modal.Header closeButton>
          <Modal.Title><h3 className='text-warning'><FontAwesomeIcon icon={faFilm} className='me-3'/>Upload Videos</h3></Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <p>please fill the following details</p>
          <form action="" className='border border-primary rounded p-3 m-3'>
            <div className='my-3'>
              <input type="text" value={videoDetails.caption} placeholder='Video caption' className='form-control' onChange={(e)=>setVideoDetails({...videoDetails, caption:e.target.value})}/>
            </div>
            <div className='mb-3'>
              <input type="text" value={videoDetails.imageUrl} placeholder='Video Image' className='form-control' onChange={(e)=>setVideoDetails({...videoDetails, imageUrl:e.target.value})}/>
            </div>
            <div className='mb-3'>
              <input type="text" value={videoDetails.embedLink} placeholder='Video URL' className='form-control' onChange={(e)=>setVideoDetails({...videoDetails, embedLink:e.target.value})}/>
            </div>
          </form>
        </Modal.Body>
        <Modal.Footer>
          <Button variant='secondary' onClick={handleReset} >
            Reset
          </Button>
          <Button variant='primary' onClick={handleAdd}>
            Upload
          </Button>
        </Modal.Footer>

        {/* <ToastContainer position='top-center' theme='2000' autoClose={2000}/> */}
        <ToastContainer
          position="top-center"
          autoClose={2000}
          theme="colored"
        />
      </Modal>
    </>
  )
}

export default AddVideo