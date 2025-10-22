import { faFacebook, faInstagram, faLinkedin, faTwitter, faWhatsapp, faXTwitter } from '@fortawesome/free-brands-svg-icons'
import { faVideo } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import React from 'react'
import { Link } from 'react-router-dom'

function Footer() {
  return (
    <>
    <div className='container-fluid my-4'>
      <div className='row'>
      <div className="col-md-4 p-4">
        <h5 className='text-warning'><FontAwesomeIcon icon={faVideo} beat className='me-2'/>Bootstrap</h5>
        <div className='mt-4' style={{textAlign:"justify"}}>
        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Deserunt, debitis atque laudantium nihil enim incidunt sequi corrupti ipsa eos ipsum expedita quisquam perspiciatis voluptas assumenda. Quibusdam aut accusamus et quasi?</p>
        </div>
      </div>
      <div className="col-md-2 p-4 d-flex justify-content-center text-align-center">
        <div>
          <h5>Links</h5>
          <Link to={'/'} className='text-decoration-none'><p className='mt-4 text-success'>Landing Page</p></Link>
          <Link to={'/home'} className='text-decoration-none'><p className='text-success'>Home Page</p></Link>
          <Link to={'/watch-his'} className='text-decoration-none'><p className='text-success'>Watch History</p></Link>
        </div>
      </div>
      <div className="col-md-2 p-4 d-flex justify-content-center text-align-center">
        <div>
          <h5>Guides</h5>
          <p className='mt-4'>Bootstrap</p>
          <p>Tailwind</p>
          <p>Bootswatch</p>
        </div>
      </div>
      <div className="col-md-4 p-4">
        <h5>Contact Us</h5>
        <div className='d-flex mt-4 pe-5'>
          <input type="text" placeholder='Email Id' className='form-control'/>
          <button className='btn btn-warning ms-3'>Subscribe</button>
        </div>
        <div className='d-flex justify-content-between mt-4 pe-5 text-primary'>
        <FontAwesomeIcon icon={faFacebook} className='fa-2x'/>
        <FontAwesomeIcon icon={faWhatsapp} className='fa-2x'/>
        <FontAwesomeIcon icon={faXTwitter} className='fa-2x'/>
        <FontAwesomeIcon icon={faInstagram} className='fa-2x'/>
        <FontAwesomeIcon icon={faLinkedin} className='fa-2x'/>
        </div>
      </div>
      </div>
    </div>
    </>
   
  )
}

export default Footer