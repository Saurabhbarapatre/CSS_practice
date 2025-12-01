//Create a modal popup using only CSS (checkbox hack allowed).

//  <!DOCTYPE html>
//  <html lang="en">
//    <head>
//      <meta charset="UTF-8">
//      <meta name="viewport" content="width=device-width, initial-scale=1.0">

//      <title>Document</title>   </head>
//    <body>

//      <div id="root"></div>
//      <input type="checkbox" id="check"/>
//      <label for="check" class="but">Open Modal</label>

//      <div  class="modal" >
//        <div class="child" >
//          <label for="check" class="cross">&times</label>
//          <p>This is modal</p>
//        </div>
//      </div>

//    </body>
//  </html>

// #check {
//   visibility: hidden;
// }

// .but {
//   cursor: pointer;
// }

// /* FULL SCREEN OVERLAY */
// .modal {
//   display: none;
//   position: fixed;       /* stick to viewport */
//   top: 0;
//   left: 0;
//   height: 100vh;
//   width: 100vw;
//   background: rgba(0,0,0,0.6);   /* black transparent */
//   justify-content: center;
//   align-items: center;
// }

// /* WHITE MODAL BOX */
// .child {
//   background: white;
//   padding: 20px;
//   border-radius: 10px;
//   min-width: 250px;
// }

// #check:checked ~ .modal {
//   display: flex;   /* show modal */
// }

// .cross {
//   cursor: pointer;
// }
