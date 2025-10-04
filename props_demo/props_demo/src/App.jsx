// import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
// import './App.css'

import ImageDemo from "./ImageDemo";
import PrintName from "./PrintName";

function App() {
  // const [count, setCount] = useState(0)

  const var1=['Ketaki'];

  const image_data=[
    {
      head:"Image Demo",
      image:'./src/images/illustrations/image1.jpg',
      caption:'This is my image taken using props'
    }
  ]

  return (
    <>
      <PrintName name={var1}/>

      <ImageDemo data={image_data}/>
    </>
  )
}

export default App
