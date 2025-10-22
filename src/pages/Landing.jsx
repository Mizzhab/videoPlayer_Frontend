import React from 'react'
import { Link } from 'react-router-dom'
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col'

function Landing() {
  return (
    <>
    <div className="container">
      <div className="row">
        <div className="col-md-6 px-4">
          <h4>Welcome to <span className='text-warning'>Media Player</span></h4>
          <p className='mt-5' style={{textAlign:'justify'}}>Lorem Lorem ipsum dolor sit amet consectetur adipisicing elit. Doloremque maxime nisi pariatur nemo quo iure voluptas necessitatibus labore eius! Accusantium ex esse temporibus neque ipsam debitis consectetur et dignissimos natus. Lorem ipsum dolor sit amet consectetur adipisicing elit. Non aliquid obcaecati velit? Voluptate, reprehenderit voluptas ut debitis similique ad error beatae facere explicabo praesentium atque sapiente reiciendis iure eveniet! Minus.</p>

         <Link to={'/home'}> <button className='btn btn-warning mt-5'>Get Started</button></Link>
        </div>
        <div className="col-md-6 px-4 d-flex justify-content-center align-items-center mt-5 mt-md-0 p-5">
        <img src="https://i.pinimg.com/originals/33/a4/6f/33a46f727dbe790d436616a1f56fce9c.gif" alt="no image" style={{height:"280px",width:"50%"}}/>
        </div>
      </div>
    </div>
    <div>
      <div className="container">
        <h4 className='text-center mt-5'>Features</h4>
      </div>
    </div>

      <Container className= ''>
      <Row className='mt-5 p-md-5 p-3 border border-secondary rounded d-flex justify-content-between'>
          <Col md ={6} className=" p-md-5 p-3">
          <h2 className='text-warning'>Simple Fast and Powerful</h2>
          <p className='mt-4'style={{textAlign:'justify',fontSize:'16px'}}><span className='fs-5'>Play Everything</span> : Lorem ipsum, dolor sit amet consectetur adipisicing elit. Doloremque corporis veniam quaerat ad beatae </p>
          <p className='mt-4'style={{textAlign:'justify',fontSize:'16px'}}><span className='fs-5'>Play Everything</span> : Lorem ipsum, dolor sit amet consectetur adipisicing elit. Doloremque corporis veniam quaerat ad beatae </p>
          <p className='mt-4'style={{textAlign:'justify',fontSize:'16px'}}><span className='fs-5'>Play Everything</span> : Lorem ipsum, dolor sit amet consectetur adipisicing elit. Doloremque corporis veniam quaerat ad beatae </p>
          </Col>
          <Col md ={6} className=" second-column" style={{position:'relative'}}>       
            <iframe style={{ height: "90%", width: "100%", position:"absolute" }} src="https://www.youtube.com/embed/jwErAY9QjMA?si=IndR6wS9QAdXD793" title="YouTube video player" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen></iframe>
          </Col>
      </Row>
    </Container>
    </>
  )
}

export default Landing