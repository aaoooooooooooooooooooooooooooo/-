// src/components/Transition/Transition.js
import React, { useEffect, useRef } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import './Transition.css';

const Transition = ({ children }) => {
  const location = useLocation();
  const navigate = useNavigate();
  const [isLeaving, setIsLeaving] = React.useState(false);
  const [key, setKey] = React.useState(location.key);

  useEffect(() => {
    if (location.key !== key) {
      setIsLeaving(true);
      const timer = setTimeout(() => {
        setKey(location.key);
        setIsLeaving(false);
      }, 300);

      return () => clearTimeout(timer);
    }
  }, [location.key, key]);

  return (
    <div className={`transition-wrapper ${isLeaving ? 'leaving' : 'entering'}`}>
      <div key={key} className="transition-content">
        {children}
      </div>
    </div>
  );
};

export default Transition;