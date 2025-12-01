// export default function App() {
//   return (
//     <div className="scene">
//       <div className="card">
//         <div className="card_face card_face--front">
//           <h3>Front</h3>
//           <p>Click / hover to flip</p>
//         </div>
//         <div className="card_face card_face--back">
//           <h3>Back</h3>
//           <p>More info here</p>
//         </div>
//       </div>
//     </div>
//   );
// }


// /* container that gives perspective */
// .scene {
//     width: 260px;
//     height: 160px;
//     perspective: 1000px;
//     /* controls 3D depth */
//     margin: 40px;
// }

// /* the 3D card wrapper */
// .card {
//     width: 100%;
//     height: 100%;
//     position: relative;
//     transform-style: preserve-3d;
//     /* keep children in 3D space */
//     transition: transform 0.6s cubic-bezier(.4, .2, .2, 1);
//     cursor: pointer;
// }

// /* flip on hover (or focus-within to support keyboard) */
// .scene:hover .card,
// .scene:focus-within .card {
//     transform: rotateY(180deg);
// }

// .card_face {
//     position: absolute;
//        inset: 0;                    /* top:0; right:0; bottom:0; left:0 */
//        display: flex;
//        align-items: center;
//        justify-content: center;
//        backface-visibility: hidden; /* hide face when rotated away */
//        border-radius: 8px;
//        box-sizing: border-box;
//        padding: 16px  ;
//        font-family: system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial;
//      }

// .card_face--front {
//   background: linear-gradient(180deg, #fff 0%#f7f7f7    100%);
//   border: 1px solid #ddd;
//   color: #222;
//  }

//  .card_face--back {
//    background: linear-gradient(180deg, #4a90e2 0%, #357ab8 100%);
//    color: white;
//    transform: rotateY(180deg);
//    border: 1px solid rgba(0,0,0,0.08);
//  }

//   @media (max-width: 420px) {
//         .scene { width: 220px; height: 140px; }
//       }