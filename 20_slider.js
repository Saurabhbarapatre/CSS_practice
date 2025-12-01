// This is useless question

//Create a carousel/slider using only CSS (radio-button hack).

// export default function App() {
//   return (
//     <div className="slider-container">

//       {/* Radio Buttons */}
//       <input type="radio" name="slider" id="slide1" defaultChecked />
//       <input type="radio" name="slider" id="slide2" />
//       <input type="radio" name="slider" id="slide3" />

//       {/* Slides */}
//       <div className="slides">
//         <div className="slide s1">Slide 1</div>
//         <div className="slide">Slide 2</div>
//         <div className="slide">Slide 3</div>
//       </div>

//       {/* Manual Navigation Buttons */}
//       <div className="navigation">
//         <label htmlFor="slide1" className="nav-btn"></label>
//         <label htmlFor="slide2" className="nav-btn"></label>
//         <label htmlFor="slide3" className="nav-btn"></label>
        
//       </div>

//     </div>
//   );
// }


// .slider-container {
//   width: 300px;
//   height: 200px;
//   position: relative;
//   overflow: hidden;
//   margin: auto;
//   border: 2px solid black;
//   border-radius: 10px;
// }

// /* Hide radio inputs */
// input[type="radio"] {
//   display: none;
// }

// .slides {
//   width: 300%;
//   height: 100%;
//   display: flex;
//   transition: all 1s;
// }

// .slide {
//   width: 100%;
//   flex-shrink: 0;
//   font-size: 30px;
//   display: flex;
//   justify-content: center;
//   align-items: center;
//   background: lightgray;
//   font-weight: bold;
//   border-right: 1px solid #ccc;
// }

// /* Sliding effect using radio button hack */
// #slide1:checked ~ .slides {
//   transform: translateX(0);
// }

// #slide2:checked ~ .slides {
//   transform: translateX(-100%);
// }

// #slide3:checked ~ .slides {
//   transform: translateX(-200%);
// }

// /* Navigation Dots */
// .navigation {
//   position: absolute;
//   width: 100%;
//   bottom: 10px;
//   display: flex;
//   justify-content: center;
//   gap: 10px;
// }

// .nav-btn {
//   width: 12px;
//   height: 12px;
//   background: black;
//   border-radius: 50%;
//   cursor: pointer;
// }
