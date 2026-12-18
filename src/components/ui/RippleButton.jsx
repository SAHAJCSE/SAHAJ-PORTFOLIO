import React, { useCallback, useRef } from 'react';
import './ripple-button.css';

export default function RippleButton({ children, className = '', ...props }) {
  const buttonRef = useRef(null);
  const rippleRef = useRef(null);
  const isHoveredRef = useRef(false);

  const createRipple = useCallback((event) => {
    if (isHoveredRef.current || !buttonRef.current || !rippleRef.current) return;
    isHoveredRef.current = true;

    const button = buttonRef.current;
    const ripple = rippleRef.current;
    const rect = button.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height) * 2;
    const x = event.clientX - rect.left - size / 2;
    const y = event.clientY - rect.top - size / 2;

    ripple.style.width = `${size}px`;
    ripple.style.height = `${size}px`;
    ripple.style.left = `${x}px`;
    ripple.style.top = `${y}px`;

    ripple.classList.remove('ripple-leave');
    ripple.classList.add('ripple-enter');
  }, []);

  const removeRipple = useCallback((event) => {
    if (event.target !== event.currentTarget) return;
    if (!buttonRef.current || !rippleRef.current) return;
    isHoveredRef.current = false;

    const button = buttonRef.current;
    const ripple = rippleRef.current;
    const rect = button.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height) * 2;
    const x = event.clientX - rect.left - size / 2;
    const y = event.clientY - rect.top - size / 2;

    ripple.style.left = `${x}px`;
    ripple.style.top = `${y}px`;

    ripple.classList.remove('ripple-enter');
    ripple.classList.add('ripple-leave');

    const handleAnimationEnd = () => {
      if (ripple) {
        ripple.classList.remove('ripple-leave');
        ripple.removeEventListener('animationend', handleAnimationEnd);
      }
    };

    ripple.addEventListener('animationend', handleAnimationEnd);
  }, []);

  const handleMouseMove = useCallback((event) => {
    if (!buttonRef.current || !rippleRef.current || !isHoveredRef.current) return;

    const button = buttonRef.current;
    const ripple = rippleRef.current;
    const rect = button.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height) * 2;
    const x = event.clientX - rect.left - size / 2;
    const y = event.clientY - rect.top - size / 2;

    ripple.style.left = `${x}px`;
    ripple.style.top = `${y}px`;
  }, []);

  return (
    <button
      type="button"
      ref={buttonRef}
      className={`ripple-btn ${className}`.trim()}
      onMouseEnter={(e) => {
        if (e.target === e.currentTarget) {
          createRipple(e);
        }
      }}
      onMouseLeave={(e) => {
        if (e.target === e.currentTarget) {
          removeRipple(e);
        }
      }}
      onMouseMove={handleMouseMove}
      {...props}
    >
      <span className="ripple-btn-content">{children}</span>
      <span ref={rippleRef} className="ripple" />
    </button>
  );
}
