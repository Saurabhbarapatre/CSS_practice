// This shimmer is made by me

// export default function App() {
//   return (
//     <div className="parent">
//       <div className="circle">
//        <div className="shimmer-circle"></div>
//       </div>
//       <div className="bar-1">
//         <div className="shimmer-circle"></div>
//       </div>
//       <div className="bar-2">
//         <div className="shimmer-circle"></div>
//       </div>
//     </div>
//   )
// }

// .circle{
//     height:100px;
//     width:100px;
//     border:solid rgb(192, 186, 186);
//     border-radius: 50px;
//     cursor: pointer;
//     position: relative;
//     overflow:hidden;
// }

// .shimmer-circle{
//     position: absolute;
//     inset:0;
//     background: repeating-linear-gradient(90deg,
//                 #ffffff 0px,
//                 #ffffff 10px,
//                 #f0f0f0 10px,
//                 #f0f0f0 20px);
//     transform:translateX(-100%);     
//     width:100%;
//     height:100%;
//     animation:effect 1s linear infinite;       
// }

// .bar-1{
//     height:20px;
//     width:295px;
//     border: solid rgb(192, 186, 186);
//     margin-top: 10px;
//     border-radius: 50px;
//     position: relative;
//     overflow: hidden;
// }

// .bar-2{
//     height: 20px;
//         width: 295px;
//         border: solid rgb(192, 186, 186);
//         margin-top: 10px;
//         border-radius: 50px;
//       position: relative;  
//       overflow: hidden;
// }



// .circle::before{
//     transform:translateX(100%);
// }

// /

//   @keyframes effect{
//     from{transform: translateX(0%);}

//     to{transform: translateX(100%);}
// }  
