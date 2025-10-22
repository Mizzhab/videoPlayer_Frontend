import { faHome, faTrash } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { deleteHistoryApi, getAllHistoryApi } from '../services/allApi'
import { Button } from 'react-bootstrap'

function Watchhis() {
  const [allHistory, setAllHistory] = useState([])
  const [deleteHistoryProp, setDeleteHistoryProp] = useState({})

  const getAllHistory = async ()=>{
     const result = await getAllHistoryApi()
     if(result.status>=200 && result.status<300){
      setAllHistory(result.data)
     }
  }

  const deleteHistory = async(id)=>{
    const result = await deleteHistoryApi(id)
    if(result.status >=200 && result.status<300){
      setDeleteHistoryProp(result.data)
    }
  }

  useEffect(()=>{
    getAllHistory()
  },[deleteHistoryProp])

  return (
    <>
    <div className='p-5 d-flex justify-content-between'>
      <h5>Watch History</h5>
      <Link to={'/'} className='text-decoration-none'><h5><span className='d-none d-md-inline me-3'>Back Home</span> <FontAwesomeIcon icon={faHome}/></h5></Link>
    </div>
    {allHistory.length>0?<div className='container'>
      <div className='row'>
      <div className="col-md-1"></div>
      <div className="col-md-10">
        <div className='table-responsive'>
          <table className='table table-border'>
          <thead>
            <tr>
              <th className="text-center bg-secondary">SI:no</th>
              <th className="text-center bg-secondary">Caption</th>
              <th className="text-center bg-secondary">url</th>
              <th className="text-center bg-secondary">Time Stamp</th>
              <th className="text-center bg-secondary">Action</th>
            </tr>
          </thead>
          <tbody>
            {allHistory?.map((item,index)=>(<tr>
              <td className="text-center">{index+1}</td>
              <td className="text-center">{item?.caption}</td>
              <td className="text-center"><Link to={item?.url} target='-blank'>{item?.url}</Link></td>
              <td className="text-center">{item?.timestamp}</td>
              <td className="text-center"><Button variant='danger' style={{height:'35px'}} onClick={()=>{deleteHistory(item?.id)}}><FontAwesomeIcon icon={faTrash}/></Button></td>
            </tr>))}
          </tbody>
          </table>
        </div>
      </div>
      <div className="col-md-1"></div>
      </div>
    </div>
    :
    <div className='mb-5'>
        <p className='d-flex justify-content-center align-item-center text-info'>There is no history yet !!!...</p>
    </div>}

    </>
  )
}

export default Watchhis