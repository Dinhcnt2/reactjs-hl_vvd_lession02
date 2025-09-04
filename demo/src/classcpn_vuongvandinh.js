import React, { Component } from 'react'
export default class 
extends Component {
  constructor(props){
    super(props);
    this.state={
      fullName:"Vương Văn Định",
      class:"k22cnt1"
    }
  }
       users = {
        name :"Vương Văn Định",
        age: "22"

    }
    //hàm xử lý sk 
    handleChange = (event)=>{
      this.setState({
        fullName:"Nguyễn Thị Nga",
      })
    }
  render() {
    return (
      <div>
        <h2> class component demo </h2>
        {this.users.name}-{this.users.age}
        <hr/>
        <h3>info:{this.props.info}</h3>
        <h3>time:{this.props.time}</h3>
        <h3>state:
          Full name: {this.state.fullName}-
          class:{this.state.class}
        </h3>
        <button onClick={this.handleChange}> change name</button>
      </div>
    )
  }
}
