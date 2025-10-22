import { faVideo } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import React from 'react'
import { Container, Navbar } from 'react-bootstrap'
import { Link } from 'react-router-dom'

function Header() {
  return (
    <Navbar className='mt-3'>
      <Container className='justify-content-center'>
        <Link to={'/'} className='text-decoration-none'>
          <Navbar.Brand className='text-warning fs-2'>
            <FontAwesomeIcon icon={faVideo} beat className='me-3'/>
            Bootstrap
          </Navbar.Brand>
        </Link>
      </Container>
    </Navbar>
  )
}

export default Header