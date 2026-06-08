//import React from 'react'

const Footer = () => {
  return (
    <div className="bg-gray-200 h-24 flex items-center justify-center">
      <p className="font-medium">
        Copyright@
        <span className="font-bold">
          {new Date().getFullYear()}
        </span>
      </p>
    </div>
  );
};

export default Footer