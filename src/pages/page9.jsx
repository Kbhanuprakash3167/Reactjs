import React,{Component} from "react";

class Page9 extends Component{
    constructor(props){
        super(props)
        this.state ={
            num: 0
        }
    }

    increment(val){
        console.log("val=",val);
        this.setState({
            num: this.state.num + val
        })
    }

    decrement(val){
        console.log("val=",val);
        this.setState({
            num: this.state.num - val
        })
    }

    render(){
        console.log(`component rendered with state=`,this.state.num);
        return(
            <div>
                <h2>States in React</h2>
                <h3>num={this.state.num}</h3>
                <hr />
                <button onClick={()=>this.increment(10)}>Add+10</button>
                <button onClick={()=>this.decrement(10)}>Min-10</button>
            </div>
        )
        
    }
}

export default Page9