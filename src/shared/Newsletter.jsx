import React from 'react';
import './newsletter.css'

import { Container, Row, Col } from 'reactstrap';
import maleTourist from '../assets/images/male-tourist.png'


const newsletter = () => {
  return (
    <section className="newsletter">  
       <Container>
    <Row>
      <Col lg="6">
      <div className="newsletter__content">What our fans say about us
      
      <h2>Subscribe now to get useful traveling information.</h2>
      
      <div className="newsletter__input">

      <input type="email" placeholder='Enter Your Mail'/>

      <button className="btn newsletter__btn ">Subscribe</button>

      </div>

     <p>ontrary to popular belief, Lorem Ipsum is not simply random text. 
        It has roots in a piece of classical Latin literature from 45 BC, making it over 2000 years old. </p>
      </div>
      </Col>
      <Col lg="6">
        <div className="newsletter__img">
            <img src={maleTourist} alt="" />
        </div>
      </Col>
    </Row>
  </Container>
    </section>
 );
};

export default newsletter;
