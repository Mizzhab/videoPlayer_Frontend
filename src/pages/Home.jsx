import React, { useState } from 'react'
import AddVideo from '../components/AddVideo'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faClockRotateLeft }  from '@fortawesome/free-solid-svg-icons'
import { Link } from 'react-router-dom'
import AllVideos from '../components/AllVideos'
import Category from '../components/Category'

function Home() {
    const [addStatus, setAddStatus] = useState({})
    const [categoryVideoProp, setCategoryVideoProp] = useState({})
  return (
    <div>
        <div className='d-flex justify-content-between p-5'>
            <AddVideo setAddStatus ={setAddStatus}/>
            <Link to={'/watch-his'} className='text-decoration-none'><h5><span className='me-3 d-none d-md-inline'>Watch History</span><FontAwesomeIcon icon={faClockRotateLeft}/></h5></Link>
        </div>
        <div className='container-fluid px-5'>
            <div className='row'>
            <div className="col-md-9">
                <AllVideos addStatus ={addStatus} setCategoryVideoProp = {setCategoryVideoProp}/>
            </div>
            <div className="col-md-3 mt-5">
                <Category categoryVideoProp={categoryVideoProp}/>
            </div>
            </div>
        </div>
    </div>
  )
}

export default Home