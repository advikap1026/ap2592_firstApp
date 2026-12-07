import './App.css'
// import { useState } from "react";

import { useState, useEffect } from "react";

function Post(props){
  const[likes, setLikes] = useState(0); 
  useEffect(() => {
    console.log(props.title + " now has " + likes + " likes");
  }, [likes]);

  return (
    <div>
      <h2>{props.title}</h2>
      <img className="post-image" src={props.image} alt={props.title} />
      <p>{props.caption}</p>

      <button className="like-button" onClick={() => setLikes(likes + 1)}>
        Like: {likes}
      </button>
    </div>
  )
}

function Profile(props){
  return(
    <div>
     
      <h2 style={{ color: "black", textAlign: "center" }}>{props.name}</h2>
      <p className="profile-bio">
        {props.bio}
      </p>
    </div>
  )
}

function App() {

  return(
    <div id = "center">
      <section>
        <h1 style={{ color: "black", textAlign: "center", backgroundColor: "lightblue", padding: "16px" }}>
          social media page
        </h1>
      </section>

      <section>
        <Profile 
          name = "Advika Prashanth"
          bio = "bay area | cornell university '30"
        />
      </section>

      <section>
        <div className="posts-grid">
          

          <Post 
            title = "my dog"
            caption = "this is my dog zoey!"
            image = "/IMG_8237.png"
          />

          <Post 
            title = "my friends"
            caption = "at the beach!"
            image = "/IMG_0462.png"
          />

          <Post 
            title = "my hometown"
            caption = "I am from the bay area, specifically Saratoga CA."
            image = "/sf.png"
          />

          <Post 
            title = "my hobbies"
            caption = "i like to play tennis"
            image = "/tennis.png"
          />
        </div>
      </section>
      <footer>Made by Advika Prashanth · Cornell EWH 2026</footer>

    </div>




  )

  //const [count, setCount] = useState(0);

  // useEffect(() => {
  //   console.log("Count changed:", count);
  // }, [count]);

  // return (
  //   <div>
  //     <h1>{count}</h1>
  //     <button onClick={() => setCount(count + 1)}>
  //       Click me
  //     </button>
  //   </div>
  // );
}

export default App;


// function App() {
//   const [count, setCount] = useState(0);

//   return (
//     <div>
//       <h1>{count}</h1>
//       <button onClick={() => setCount(count + 1)}>
//         Click me
//       </button>
//     </div>
//   );
// }

// export default App;


// function Post(param) {
//   return (
//     <div>
//       <h2>{param.title}</h2>
//       <p>{param.content}</p>
//     </div>
//   )
// }

// function App() {
//   return (
//     <div>
//       <h1>My Social Feed</h1>
//       <button onClick={() => alert("Advika Prashanth")}>Name</button>

//       <Post title="First Post" content="Hello world!" />
//       <Post title="Update" content="Software" />
//       <Post title="Cornell" content="EWH" />

//       <Post title="about me!" content = "hi! i'm advika and im a CS major. I also have a dog!" /> 

//     </div>
//   )
// }

// export default App



// function App() {
//   return (
//     <div>
//       <h1>Hello World!</h1>
//       <p><em>This is a paragraph</em></p>
//       <h2><b>This is header 2</b></h2>
//       <ul>
//        <li>today is thursday</li>
//         <li>december 3, 2026</li>
//         <li>it is 48 degrees</li>
//       </ul>
//       <h4><u>Thank you!</u></h4>
//     </div>
//   );
// }


// export default App;


// // import { useState } from 'react'
// // import heroImg from './assets/hero.png'
// // import reactLogo from './assets/react.svg'
// // import viteLogo from './assets/vite.svg'
// // import './App.css'

// // function App() {
// //   const [count, setCount] = useState(0)

// //   return (
// //     <>
// //       <section id="center">
// //         <div className="hero">
// //           <img src={heroImg} className="base" width="170" height="179" alt="" />
// //           <img src={reactLogo} className="framework" alt="React logo" />
// //           <img src={viteLogo} className="vite" alt="Vite logo" />
// //         </div>
// //         <div>
// //           <h1>Get started</h1>
// //           <p>
// //             Edit <code>src/App.jsx</code> and save to test <code>HMR</code>
// //           </p>
// //         </div>
// //         <button
// //           type="button"
// //           className="counter"
// //           onClick={() => setCount((count) => count + 1)}
// //         >
// //           Count is {count}
// //         </button>
// //       </section>

// //       <div className="ticks"></div>

// //       <section id="next-steps">
// //         <div id="docs">
// //           <svg className="icon" role="presentation" aria-hidden="true">
// //             <use href="/icons.svg#documentation-icon"></use>
// //           </svg>
// //           <h2>Documentation</h2>
// //           <p>Your questions, answered</p>
// //           <ul>
// //             <li>
// //               <a href="https://vite.dev/" target="_blank">
// //                 <img className="logo" src={viteLogo} alt="" />
// //                 Explore Vite
// //               </a>
// //             </li>
// //             <li>
// //               <a href="https://react.dev/" target="_blank">
// //                 <img className="button-icon" src={reactLogo} alt="" />
// //                 Learn more
// //               </a>
// //             </li>
// //           </ul>
// //         </div>
// //         <div id="social">
// //           <svg className="icon" role="presentation" aria-hidden="true">
// //             <use href="/icons.svg#social-icon"></use>
// //           </svg>
// //           <h2>Connect with us</h2>
// //           <p>Join the Vite community</p>
// //           <ul>
// //             <li>
// //               <a href="https://github.com/vitejs/vite" target="_blank">
// //                 <svg
// //                   className="button-icon"
// //                   role="presentation"
// //                   aria-hidden="true"
// //                 >
// //                   <use href="/icons.svg#github-icon"></use>
// //                 </svg>
// //                 GitHub
// //               </a>
// //             </li>
// //             <li>
// //               <a href="https://chat.vite.dev/" target="_blank">
// //                 <svg
// //                   className="button-icon"
// //                   role="presentation"
// //                   aria-hidden="true"
// //                 >
// //                   <use href="/icons.svg#discord-icon"></use>
// //                 </svg>
// //                 Discord
// //               </a>
// //             </li>
// //             <li>
// //               <a href="https://x.com/vite_js" target="_blank">
// //                 <svg
// //                   className="button-icon"
// //                   role="presentation"
// //                   aria-hidden="true"
// //                 >
// //                   <use href="/icons.svg#x-icon"></use>
// //                 </svg>
// //                 X.com
// //               </a>
// //             </li>
// //             <li>
// //               <a href="https://bsky.app/profile/vite.dev" target="_blank">
// //                 <svg
// //                   className="button-icon"
// //                   role="presentation"
// //                   aria-hidden="true"
// //                 >
// //                   <use href="/icons.svg#bluesky-icon"></use>
// //                 </svg>
// //                 Bluesky
// //               </a>
// //             </li>
// //           </ul>
// //         </div>
// //       </section>

// //       <div className="ticks"></div>
// //       <section id="spacer"></section>
// //     </>
// //   )
// // }

// // export default App
