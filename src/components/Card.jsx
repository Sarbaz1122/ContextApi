import React from 'react';
import pics from './pic1.jpg';

function Card() {
  return (
    <div className="max-w-sm rounded  shadow-lg-700 bg-amber-900 p-6 m-4 bg-blue-200 hover:bg-red-400">
      <img className='w-30 h-30' src={pics} alt="Nature" />
      <p>This is my pic</p>
    </div>
  );
}

export default Card;

