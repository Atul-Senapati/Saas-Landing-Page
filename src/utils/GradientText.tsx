import React from 'react'

const GradientText = ({text}:{text:string}) => {
  return (
    <span className="bg-indigo-500  text-transparent bg-clip-text p-1">
      {text}
    </span>
  );
}

export default GradientText
