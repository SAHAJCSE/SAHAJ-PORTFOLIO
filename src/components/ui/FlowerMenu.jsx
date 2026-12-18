import React, { useCallback, useEffect, useId, useRef, useState } from 'react';
import './flower-menu.css';

function MenuToggler({
  isOpen,
  onToggle,
  backgroundColor,
  iconColor,
  animationDuration,
  togglerSize,
  iconSize,
  controlsId,
  triggerLabel,
  buttonRef,
}) {
  const lineHeight = Math.max(2, iconSize * 0.1);
  const lineWidth = iconSize * 0.8;
  const lineSpacing = iconSize * 0.25;

  return (
    <button
      ref={buttonRef}
      type="button"
      className="flower-toggler"
      style={{
        backgroundColor,
        color: iconColor,
        width: togglerSize,
        height: togglerSize,
      }}
      aria-expanded={isOpen}
      aria-haspopup="menu"
      aria-controls={controlsId}
      aria-label={isOpen ? 'Close menu' : triggerLabel}
      onClick={onToggle}
    >
      <span
        aria-hidden="true"
        className="flower-toggler-icon"
        style={{ width: iconSize, height: iconSize }}
      >
        {[0, 1, 2].map((i) => {
          const lineClasses = ['flower-toggler-line'];
          if (isOpen && i === 0) lineClasses.push('flower-toggler-line--hidden');
          if (isOpen && i === 1) lineClasses.push('flower-toggler-line--rot-pos');
          if (isOpen && i === 2) lineClasses.push('flower-toggler-line--rot-neg');

          return (
            <span
              key={i}
              className={lineClasses.join(' ')}
              style={{
                transitionDuration: `${Math.min(animationDuration, 180)}ms`,
                width: lineWidth,
                height: lineHeight,
                top: isOpen
                  ? `calc(50% - ${lineHeight / 2}px)`
                  : `calc(50% + ${(i - 1) * lineSpacing}px - ${lineHeight / 2}px)`,
              }}
            />
          );
        })}
      </span>
    </button>
  );
}

export default function FlowerMenu({
  menuItems = [],
  iconColor = 'var(--bg, #ffffff)',
  backgroundColor = 'var(--ink, #1f2328)',
  animationDuration = 220,
  togglerSize = 48,
  petalGap = 24,
  itemSize = 40,
  petalAngles,
  compactLayout = false,
  fullBleedIcons = false,
  autoFocusOnOpen = true,
  triggerLabel = 'Open links menu',
  menuLabel = 'Menu',
  open: controlledOpen,
  onOpenChange,
  onPetalAreaEnter,
  onPetalAreaLeave,
  onTogglerClick,
  className = '',
  style,
  ...props
}) {
  const menuId = useId();
  const rootRef = useRef(null);
  const triggerRef = useRef(null);
  const itemRefs = useRef([]);
  const [uncontrolledOpen, setUncontrolledOpen] = useState(false);

  const isControlled = controlledOpen !== undefined;
  const isOpen = isControlled ? controlledOpen : uncontrolledOpen;

  const setOpen = useCallback(
    (nextOrUpdater) => {
      if (isControlled) {
        const nextVal =
          typeof nextOrUpdater === 'function' ? nextOrUpdater(controlledOpen) : nextOrUpdater;
        onOpenChange?.(nextVal);
      } else {
        setUncontrolledOpen((prev) => {
          const nextVal = typeof nextOrUpdater === 'function' ? nextOrUpdater(prev) : nextOrUpdater;
          onOpenChange?.(nextVal);
          return nextVal;
        });
      }
    },
    [isControlled, controlledOpen, onOpenChange],
  );

  const itemCount = menuItems.length;
  const safeTogglerSize = Math.max(44, togglerSize);
  const iconSize = 20;
  const petalIconSize = fullBleedIcons ? itemSize : 16;
  const orbitRadius = safeTogglerSize / 2 + itemSize / 2 + petalGap;
  const containerSize = compactLayout
    ? safeTogglerSize
    : (orbitRadius + itemSize / 2) * 2 + 8;

  const close = useCallback(() => {
    setOpen(false);
    triggerRef.current?.focus();
  }, [setOpen]);

  const toggle = useCallback(() => {
    if (onTogglerClick) {
      onTogglerClick();
      return;
    }
    setOpen((value) => !value);
  }, [onTogglerClick, setOpen]);

  useEffect(() => {
    if (!isOpen) return undefined;

    const onPointerDown = (event) => {
      if (rootRef.current?.contains(event.target)) return;
      if (event.target instanceof Element && event.target.closest('[data-flower-toggle]')) return;
      setOpen(false);
    };

    document.addEventListener('pointerdown', onPointerDown);
    return () => document.removeEventListener('pointerdown', onPointerDown);
  }, [isOpen, setOpen]);

  useEffect(() => {
    if (!isOpen || !autoFocusOnOpen) return;
    itemRefs.current[0]?.focus({ preventScroll: true });
  }, [isOpen, autoFocusOnOpen]);

  const focusItem = (index) => {
    if (itemCount === 0) return;
    const next = (index + itemCount) % itemCount;
    itemRefs.current[next]?.focus();
  };

  const onMenuKeyDown = (event) => {
    const activeIndex = itemRefs.current.findIndex((node) => node === document.activeElement);

    switch (event.key) {
      case 'Escape':
        event.preventDefault();
        close();
        break;
      case 'Tab':
        setOpen(false);
        break;
      case 'Home':
        event.preventDefault();
        itemRefs.current[0]?.focus();
        break;
      case 'End':
        event.preventDefault();
        itemRefs.current[itemCount - 1]?.focus();
        break;
      case 'ArrowRight':
      case 'ArrowDown':
        event.preventDefault();
        focusItem(activeIndex < 0 ? 0 : activeIndex + 1);
        break;
      case 'ArrowLeft':
      case 'ArrowUp':
        event.preventDefault();
        focusItem(activeIndex <= 0 ? itemCount - 1 : activeIndex - 1);
        break;
      default:
        break;
    }
  };

  return (
    <nav
      ref={rootRef}
      aria-label={menuLabel}
      className={`flower-menu ${compactLayout ? 'flower-menu--compact' : ''} ${className}`.trim()}
      style={{
        width: containerSize,
        height: containerSize,
        minHeight: containerSize,
        ...style,
      }}
      {...props}
    >
      <MenuToggler
        isOpen={isOpen}
        onToggle={toggle}
        backgroundColor={backgroundColor}
        iconColor={iconColor}
        animationDuration={animationDuration}
        togglerSize={safeTogglerSize}
        iconSize={iconSize}
        controlsId={menuId}
        triggerLabel={triggerLabel}
        buttonRef={triggerRef}
      />

      <ul
        id={menuId}
        role="menu"
        aria-orientation="vertical"
        inert={!isOpen ? '' : undefined}
        onKeyDown={onMenuKeyDown}
        className="flower-list"
      >
        {menuItems.map((item, index) => {
          const Icon = item.icon;
          const angle =
            Array.isArray(petalAngles) && typeof petalAngles[index] === 'number'
              ? petalAngles[index]
              : (360 / itemCount) * index;
          const openDelay = 10 + index * 20;
          const closeDelay = (itemCount - 1 - index) * 14;

          return (
            <li
              key={item.key ?? item.href}
              role="none"
              className={`flower-petal ${isOpen ? 'flower-petal--open' : ''}`.trim()}
              style={{
                width: itemSize,
                height: itemSize,
                transitionDuration: `${animationDuration}ms`,
                transitionDelay: isOpen ? `${openDelay}ms` : `${closeDelay}ms`,
                transform: isOpen
                  ? `rotate(${angle}deg) translateX(-${orbitRadius}px) scale(1)`
                  : 'rotate(0deg) translateX(0) scale(0.72)',
              }}
            >
              <a
                ref={(node) => {
                  itemRefs.current[index] = node;
                }}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                role="menuitem"
                aria-label={item.label}
                title={item.label}
                tabIndex={isOpen ? 0 : -1}
                className={`flower-petal-link ${isOpen ? 'flower-petal-link--open' : ''} ${
                  fullBleedIcons ? 'flower-petal-link--brand' : ''
                }`.trim()}
                style={{
                  backgroundColor: fullBleedIcons ? 'transparent' : backgroundColor,
                  color: iconColor,
                  '--petal-counter-rot': `-${angle}deg`,
                }}
                onMouseEnter={onPetalAreaEnter}
                onMouseLeave={onPetalAreaLeave}
                onClick={() => setOpen(false)}
              >
                <span className="flower-petal-sr">{item.label}</span>
                <Icon
                  aria-hidden="true"
                  style={{ width: petalIconSize, height: petalIconSize, display: 'block' }}
                />
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
