import { faTrash } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import React, { useState } from 'react'
import { Button, Card, Modal } from 'react-bootstrap'
import { addHistoryApi, deleteVideoApi } from '../services/allApi'

function VideoCard({video, setDeleteVideoProp, present}) {
  const [show, setShow] = useState(false)
  const handlOpen=()=>{
    setShow(true); addHistory()
  }
  const handlClose=()=>{
    setShow(false)
  }

  const deleteAVideo = async(id)=>{
    const result = await deleteVideoApi(id)
    if(result.status>=200 && result.status<300){
      setDeleteVideoProp(result.data)
    }
  }

    const addHistory = async()=>{
      const date = new Date()
      const time = Intl.DateTimeFormat('en-GB',{day:"2-digit", month:"2-digit", year:"numeric", hour:"2-digit", minute:"2-digit", second:"2-digit"}).format(date)

      const reqBody ={
        caption: video?.caption,
        url: video?.embedLink,
        timestamp: time
      }

      const result = await addHistoryApi(reqBody)
      
    }

    //drag a video

    const videoDrag =(e, video)=>{

      e.dataTransfer.setData("videoDetails", JSON.stringify(video))
    }

  return (
    <Card style={{width:'100%', height: !present?'420px': "auto"}} className='p-2' draggable onDragStart={(e)=>videoDrag(e, video)}>
      {!present && <Card.Img src={video?.imageUrl} style={{height:'300px', objectFit:'cover'}} onClick={handlOpen}/>}
      <Card.Body className='d-flex justify-content-between'>
        <Card.Text>
          {video?.caption}
        </Card.Text>
        <div className='d-flex flex-column justify-content-center '>
          {!present && <Button variant='danger' style={{height:'35px'}} onClick={()=>deleteAVideo(video?.id)} ><FontAwesomeIcon icon={faTrash}/></Button>}
        </div>
      </Card.Body>

      <Modal show={show} onHide={handlClose}>
        <Modal.Header closeButton>
          <Modal.Title>Video</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <iframe width="100%" height="315px" src={`${video?.embedLink}?autoplay=1`} title="Youtube Video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
        </Modal.Body>
      </Modal>
    </Card>
  )
}

export default VideoCard