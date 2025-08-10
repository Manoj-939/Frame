import React from 'react'

export default function Videos() {
  let videos=["python","reactjs","nodejs","jscript"]
  return (
    <div>
       {
        videos.map((video,index) =>{
          return <li>{video}-{index}</li>
        })
       }










      <h1>My Channel Component</h1>
    </div>
  )
}
