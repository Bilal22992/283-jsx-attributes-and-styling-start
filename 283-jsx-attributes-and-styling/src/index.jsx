import React from "react";
import ReactDOM from "react-dom/client";

const root =ReactDOM.createRoot(
  
  document.getElementById("root")
);

root.render(<div>
    <h1 className="header" contentEditable="true" spellCheck="false">My Favouritefsdfsdfwes Foods</h1>
    <ul>
      <img src="https://images.unsplash.com/photo-1662947190722-5d272f82a526?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1528"></img>
      <img src="https://images.unsplash.com/photo-1678483790053-71367bc7a02c?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1528"/>
      <img src="https://images.unsplash.com/photo-1662947203440-573db428a7ab?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1528"/>
    </ul>
  </div>)

// If you're running this locally in VS Code use the commands:
// npm install
// to install the node modules and
// npm run dev
// to launch your react project in your browser
