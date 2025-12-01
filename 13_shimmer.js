//  Create a shimmer ui

{/* <div class="skeleton-wrapper">
  <div class="skeleton avatar"></div>
  <div class="skeleton title"></div>
  <div class="skeleton line"></div>
  <div class="skeleton line"></div>
</div> */}


// .skeleton-wrapper {
//   width: 260px;
//   padding: 20px;
//   display: flex;
//   flex-direction: column;
//   gap: 12px;
// }

// .skeleton {
//   background: #eee;
//   border-radius: 6px;
//   position: relative;
//   overflow: hidden;
// }

/* Sizes */
// .avatar {
//   width: 60px;
//   height: 60px;
//   border-radius: 50%;
// }

// .title {
//   width: 80%;
//   height: 18px;
// }

// .line {
//   width: 100%;
//   height: 14px;
// }

/* Shimmer effect */
// .skeleton::before {
//   content: "";
//   position: absolute;
//   inset: 0;
//   background: linear-gradient(
//     90deg,
//     rgba(255,255,255,0) 0%,
//     rgba(255,255,255,0.6) 50%,
//     rgba(255,255,255,0) 100%
//   );
//   transform: translateX(-100%);
//   animation: shimmer 1.2s infinite;
// }

// @keyframes shimmer {
//   100% {
//     transform: translateX(100%);
//   }
// }


// Another css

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
//     background: linear-gradient(90deg,
//         rgba(255, 255, 255, 0) 0%,
//                rgba(200,200,200,0.6) 50%,
//                 rgba(255,255,255,0) 100%);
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

/* .circle::after{
    content:"";
    height:100%;
    width:100%;
    background: repeating-linear-gradient(90deg,
                #ffffff 0px,
                #ffffff 10px,
                #f0f0f0 10px,
                #f0f0f0 20px);
    position: absolute;
   transform:translateX(-100%);
   animation:effect 1s linear infinite;
} */

//      @keyframes effect{
//     from{transform: translateX(0%);}

//     to{transform: translateX(100%);}
// }     