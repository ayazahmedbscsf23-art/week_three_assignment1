import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import MyColors from './Mycolors'
import "./App.css";
import MyComponent1 from './MyComponent1';




const root = createRoot(document.getElementById('root'))

root.render(
  
    <>
     <MyComponent1 />
    </>
  
)

