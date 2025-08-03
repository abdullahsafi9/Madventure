import React from 'react';
import CommonSection from '../shared/CommonSection';
import {Container, Row, Col} from 'reactstrap';
import "../styles/about.css"
import Subtitle from "./../shared/Subtitle";
import heroImg from '../assets/images/hero-img01.jpg';
import  Newsletter from "./../shared/Newsletter";

const About = () => {
  return (
    <>
    <CommonSection title={"About"} />

    <section>

    <Container>
      <Row>
         <Col lg='6'>
          <div className="hero__content">
               <div className="hero__subtitle d-flex align-items-center">
                <Subtitle subtitle={'About Us'}/>
             
               </div>
               <h1>Traveling opens the door to creating <span className="highlight">memories</span></h1>
               <p>Lorem Ipsum is simply dummy text of the printing and typesetting industry. 
                Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, 
                when an unknown printer took a galley of type and scrambled it to make a type specimen book. 
                It has survived not only five centuries, but also the leap into electronic typesetting, 
                remaining essentially unchanged. </p>

          </div>
         </Col>
         <Col lg='6'>
          <div className="hero__img-box">
            <img src={heroImg} alt=""/>
          </div>
         </Col>
      

      </Row>

      <Row>
      <Col lg='6'>
          <div className="hero__img-box">
            <img src={heroImg} alt=""/>
          </div>
         </Col>

         <Col lg='6'>
          <div className="hero__content">
               <div className="hero__subtitle d-flex align-items-center">
                <Subtitle subtitle={'Our Mission'}/>
             
               </div>
               <h1>Traveling opens the door to creating <span className="highlight">memories</span></h1>
               <p>Lorem Ipsum is simply dummy text of the printing and typesetting industry. 
                Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, 
                when an unknown printer took a galley of type and scrambled it to make a type specimen book. 
                It has survived not only five centuries, but also the leap into electronic typesetting, 
                remaining essentially unchanged. </p>

          </div>
         </Col>

      </Row>

      <Row>
     
         <Col lg='6'>
          <div className="hero__content">
               <div className="hero__subtitle d-flex align-items-center">
                <Subtitle subtitle={'Our Vision'}/>
             
               </div>
               <h1>Traveling opens the door to creating <span className="highlight">memories</span></h1>
               <p>Lorem Ipsum is simply dummy text of the printing and typesetting industry. 
                Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, 
                when an unknown printer took a galley of type and scrambled it to make a type specimen book. 
                It has survived not only five centuries, but also the leap into electronic typesetting, 
                remaining essentially unchanged. </p>

          </div>
         </Col>

         <Col lg='6'>
          <div className="hero__img-box">
            <img src={heroImg} alt=""/>
          </div>
         </Col>

      </Row>
     </Container>

    </section>

    <Newsletter />
    </>
  );
}

export default About;
