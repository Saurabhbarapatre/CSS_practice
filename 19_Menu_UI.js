
//Build a fully responsive navbar with hamburger menu (CSS only).


// export default function App() {
//   return (
//     <div className="navbar">
//       <div className="logo">MyLogo</div>

//       {/* Hidden checkbox */}
//       <input type="checkbox" id="menu-toggle" />

//       {/* Hamburger icon */}
//       <label htmlFor="menu-toggle" className="hamburger">
//         ☰
//       </label>

//       {/* Menu */}
//       <ul className="menu">
//         <li><a href="#">Home</a></li>
//         <li><a href="#">Services</a></li>
//         <li><a href="#">About</a></li>
//         <li><a href="#">Contact</a></li>
//       </ul>
//     </div>
//   );
// }


// * {
//   margin: 0;
//   padding: 0;
//   box-sizing: border-box;
// }

// .navbar {
//   background: #333;
//   padding: 15px 20px;
//   color: white;
//   display: flex;
//   justify-content: space-between;
//   align-items: center;
//   position: relative;
// }

/* Menu (Desktop) */
// .menu {
//   display: flex;
//   gap: 20px;
//   list-style: none;
// }

// .menu li a {
//   color: white;
//   text-decoration: none;
//   font-size: 16px;
// }

// /* Checkbox hidden */
// #menu-toggle {
//   display: none;
// }

// /* Hamburger Icon (Mobile Only) */
// .hamburger {
//   display: none;
//   font-size: 28px;
//   cursor: pointer;
// }

// /* Mobile Styles */
// @media (max-width: 768px) {
  
//   /* Hide desktop menu */
//   .menu {
//     display: none;
//     flex-direction: column;
//     background: #444;
//     position: absolute;
//     top: 60px;
//     right: 0;
//     width: 150px;
//     padding: 20px;
//     gap: 15px;
//   }

//   /* Show menu when checkbox is checked */
//   #menu-toggle:checked ~ .menu {
//     display: flex;
//   }

//   /* Show hamburger icon */
//   .hamburger {
//     display: block;
//   }
// }
