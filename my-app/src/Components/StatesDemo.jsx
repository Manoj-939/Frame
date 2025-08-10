import React, { useState } from 'react'

export default function StatesDemo() {
    const [videoname,Setvideoname]=useState("react js")
    const [videolike,Setvideolike]=useState(95)
  return (
    <div>
      <h1>States Demo</h1>
      <h4>Video name:{videoname}</h4>
      <h4>Likes:{videolike}</h4>
      <button onClick={()=>{Setvideolike(videolike+1)}}>Like Video</button> <br /><br />
      <button onClick={()=>{Setvideolike(videolike-1)}}>DisLike Video</button>
      {
        videolike>=100 &&
        <p>People Liking</p>
      }
      {
       videolike<100&&
       <p>people like please</p>
       
       

}
    </div>
  )
}
