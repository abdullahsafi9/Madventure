import React from 'react';
import TourCard from '../../shared/TourCard';
import tourdata from '../../assets/data/tours'
import{Col} from "reactstrap";

const FeaturedTourList = () => {

  
  return (
    <>
   
    
    {
     tourdata?.map(tour=>(
        <Col lg='3' md='6' sm='6'  className='mb-4' key={tour._id}>
          <TourCard tour={tour}/>
          </Col>
     ))
      
    }

  
    </>
  );
};

export default FeaturedTourList;