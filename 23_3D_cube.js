// export default function App() {
//     return (
//         <div className="parent">
//             <div className="cube">
//                 <div className=" front">front</div>
//                 <div className=" back">back</div>
//                 <div className="left">left</div>
//                 <div className="right">right</div>
//                 <div className="top">top</div>
//                 <div className="bottom">bottom</div>
//             </div>
//         </div>
//     );
// }

// .parent{
//  perspective: 1000px;  
//  margin:50px; 
// }

// .cube{
//  height:180px;
//  width:180px;
//  position:relative;
//  transform-style: preserve-3d;
//  animation:rotate 10s linear infinite;
// }



// .front{
//     height:100%;
//     width:100%;
//     position: absolute;
//     transform:rotateY(0deg) translateZ(90px);
//     background: linear-gradient(90deg,
//                 #6d5dfc,
//                 #46c3ff);
// }

// .back{
//     height:100%;
//     width:100%;
//     position: absolute;
//     transform: rotateY(180deg) translateZ(90px);
//     background: linear-gradient(90deg,
//                 #6d5dfc,
//                 #46c3ff);
// }

// .left{
//     position: absolute;
//     height:100%;
//     width:100%;
//     transform: rotateY(-90deg) translateZ(90px);
//     background: linear-gradient(90deg,
//                 #6d5dfc,
//                 #46c3ff);
// }

// .right{
//     position: absolute;
//         height: 100%;
//         width: 100%;
//         transform: rotateY(90deg) translateZ(90px);
//         background: linear-gradient(90deg,
//                     #6d5dfc,
//                     #46c3ff);
// }

// .top{
//     position: absolute;
//         height: 100%;
//         width: 100%;
//         transform: rotatex(90deg) translateZ(90px);
//         background: linear-gradient(90deg,
//                     #6d5dfc,
//                     #46c3ff);
// }

// .bottom{
//     position: absolute;
//         height: 100%;
//         width: 100%;
//         transform: rotatex(-90deg) translateZ(90px);
//         background: linear-gradient(90deg,
//                     #6d5dfc,
//                     #46c3ff);
// }

// @keyframes rotate{
//     from{
//         transform: rotateX(0deg)  rotateY(0deg);
//     }

//     to{
//         transform:rotateX(360deg)  rotateY(360deg);
//     }
// }

//short css

/* App.css */
// .parent {
//   perspective: 1000px;
//   width: 200px;
//   height: 200px;
//   margin: 50px auto;
// }

// .cube {
//   width: 180px;
//   height: 180px;
//   position: relative;
//   transform-style: preserve-3d;
//   animation: rotate 5s linear infinite;
//   margin: auto;
// }

// /* Cube faces */
// .face {
//   position: absolute;
//   width: 180px;
//   height: 180px;
//   display: flex;
//   justify-content: center;
//   align-items: center;
//   font-size: 18px;
//   font-weight: bold;
//   color: white;
//   background: linear-gradient(9deg, #6d5dfc, #46c3ff);
//   backface-visibility: hidden;
//   border: 1px solid rgba(255,255,255,0.3);
//   border-radius: 10px;
// }

// /* Each face rotation and translation */
// .front  { transform: rotateY(0deg) translateZ(90px); }
// .back   { transform: rotateY(180deg) translateZ(90px); }
// .left   { transform: rotateY(-90deg) translateZ(90px); }
// .right  { transform: rotateY(90deg) translateZ(90px); }
// .top    { transform: rotateX(90deg) translateZ(90px); }
// .bottom { transform: rotateX(-90deg) translateZ(90px); }

// /* Cube rotation animation */
// @keyframes rotate {
//   from { transform: rotateX(0deg) rotateY(0deg); }
//   to   { transform: rotateX(360deg) rotateY(360deg); }
// }
