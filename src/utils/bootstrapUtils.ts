// Utility classes for Bootstrap customization
export const bootstrapClasses = {
  // Layout
  flexCenter: 'd-flex align-items-center justify-content-center',
  flexBetween: 'd-flex align-items-center justify-content-between',
  flexColumn: 'd-flex flex-column',
  flexGrow: 'flex-grow-1',
  
  // Spacing
  gap3: 'gap-3',
  gap2: 'gap-2',
  gap1: 'gap-1',
  
  // Buttons
  btnTransparent: 'btn border-0 bg-transparent',
  btnRounded: 'btn border-0 rounded-circle',
  btnGreen: 'btn border-0 bg-success',
  
  // Cards
  cardRounded: 'rounded-3 shadow',
  cardHover: 'shadow-lg',
  
  // Text
  textMuted: 'text-muted',
  textWhite: 'text-white',
  fwSemibold: 'fw-semibold',
  small: 'small',
  
  // Images
  imgCover: 'w-100 h-100 object-fit-cover',
  imgRounded: 'rounded-top',
  
  // Position
  positionRelative: 'position-relative',
  positionAbsolute: 'position-absolute',
  top50: 'top-50',
  start50: 'start-50',
  translateMiddle: 'translate-middle',
  
  // Display
  dNone: 'd-none',
  dBlock: 'd-block',
  dFlex: 'd-flex',
  dLgNone: 'd-lg-none',
  dLgBlock: 'd-lg-block',
  dMdNone: 'd-md-none',
  dSmInline: 'd-sm-inline',
  
  // Grid
  rowG4: 'row g-4',
  colResponsive: 'col-xl-2 col-lg-3 col-md-4 col-sm-6 col-6',
  
  // Utilities
  cursorPointer: 'cursor-pointer',
  opacity0: 'opacity-0',
  opacity100: 'opacity-100',
  
  // Margins and Padding
  mb4: 'mb-4',
  mb2: 'mb-2',
  mb0: 'mb-0',
  me3: 'me-3',
  me2: 'me-2',
  mt3: 'mt-3',
  p3: 'p-3',
  p4: 'p-4',
  px3: 'px-3',
  px4: 'px-4',
  py2: 'py-2',
  py3: 'py-3',
  m2: 'm-2',
  
  // Icons
  fs5: 'fs-5',
  
  // Alerts
  alertDanger: 'alert alert-danger d-flex align-items-center',
  btnOutlineLight: 'btn btn-outline-light btn-sm',
  
  // Form
  formControl: 'form-control border-0',
  
  // Navigation
  navFlexColumn: 'nav flex-column gap-1',
  navItem: 'nav-item',
  navLink: 'nav-link py-2 px-3',
  navLinkActive: 'nav-link active py-2 px-3'
}

// Helper function to combine multiple classes
export const combineClasses = (...classes: string[]): string => {
  return classes.filter(Boolean).join(' ')
}

// Responsive breakpoint helpers
export const responsiveClasses = {
  mobile: {
    hide: 'd-md-none',
    show: 'd-block d-md-none'
  },
  tablet: {
    hide: 'd-none d-md-block d-lg-none',
    show: 'd-none d-md-block d-lg-none'
  },
  desktop: {
    hide: 'd-none d-lg-block',
    show: 'd-none d-lg-block'
  }
}

// Animation classes
export const animationClasses = {
  fadeIn: 'animate__animated animate__fadeIn',
  slideInUp: 'animate__animated animate__slideInUp',
  pulse: 'animate__animated animate__pulse'
}

// Color classes
export const colorClasses = {
  success: 'text-success',
  danger: 'text-danger',
  warning: 'text-warning',
  info: 'text-info',
  light: 'text-light',
  dark: 'text-dark',
  muted: 'text-muted'
}
