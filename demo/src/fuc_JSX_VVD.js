import React from 'react'
import Classcpn_vuongvandinh from './classcpn_vuongvandinh'

export default function fuc_JSX_VVD(props) {
  //biến đối tượng
    const users = {
        name :"Vương Văn Định",
        age: "22"

    }
  return (
    <div>
        <h2>function component demo</h2>
        <p>
            welcome to ,{users.name}-{users.age}
            <hr/>
          props
        <br/>fullname:{props.fullName}
        <br/> age :{props.age}
        </p>
    </div>
  )
}
