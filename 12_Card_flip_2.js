// This is simpler example to understandd 3-d flip

// IMP- Element moves in 3-d space only when properties like transfform and rotate is applied

// Refer the saved chat in chatgpt saved archives last  response to understand this 3-d effect in css

// export default function App() {
//   return (

//   <div className="wrapper">
//     <div class="card">

//     <div class="front">item-1</div>
//      <div class="back">item-2</div>
//       </div>
// </div>
// )
// }

//  .card{
//     position: relative;
//     transform-style: preserve-3d;
//     height:200px;
//     width:200px;
//     transition: 0.5s ;
// }

// .front{
//     display: flex;
//     justify-content: center;
//     position: absolute;
//     background-color: black;
//     transform: rotateY(0deg);
//     backface-visibility: hidden;
//     height:100%;
//     width:100%;
//     color: white;
//     align-items: center;
// border-radius: 10px;
// }

// .back{
//     display: flex;
//     justify-content: center;
//     align-items: center;
//     position: absolute;
//     background-color: rgb(8, 159, 210);
//     transform: rotateY(180deg);
//     backface-visibility: hidden;
//     height:100%;
//     width:100%;
//     border-radius: 10px;
// }

// .card:hover{
//     transform:rotateY(180deg);
// }

// .wrapper{
//     perspective: 1000px;
// }
