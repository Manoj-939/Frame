/*import React from 'react'
import Child1 from './Child1'

export default function Components2() {
  return (
    <div>
      <h2>Component 2</h2>
      <Child1/>
    </div>
  )
}*/

import React from 'react'

const Components2 = (props) => {
  console.log(props)
   
  return (
    <div>
      <h2>Component 2</h2>
      {props.name}

    </div>
  )
}

export default Components2;

