//Create a button with ripple animation effect using pseudo-elements.

// export default function App() {
//   return (
//     <div className="container">
//       <button class="ripple-btn">Click Me</button>
//     </div>
//   );
// }

//   .ripple-btn{
//     cursor: pointer;
//     background-color:#4a90e2;;
//     padding:11px 11px;
//     border-radius: 6px;
//     color:white;
//     border-color: white;
//     position: relative;
// }

// .ripple-btn::after{
//     position: absolute;
//     content:"";
//     width:10px;
//     background-color:rgba(255, 255, 255, 0.5);
//     height:10px;
//     border-radius: 100%;
//     opacity: 0;
//     pointer-events: none;  // It is needed as psuedo elements sits above button so it can block the click event on button
// }

// .ripple-btn:active::after{
//     animation:glow 0.6s ease-out;
// }

// @keyframes glow{
//     0%{
//         transform:scale(0);
//         opacity: 0.8;
//     }

//     100%{
//         transform: scale(15);
//         opacity: 0;
//     }
// }
