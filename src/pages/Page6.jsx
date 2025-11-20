import React from "react";
//global variable
let x= 146.77;
const y= 1257.25
let str="Welcome to the string"
let isUser = "True"
let Users =["jhon","sam","tom","harry"]
let courses=[
    {
        id:1,
        title:"Frontend",
        duration:"4months"
    },
    {
        id:2,
        title:"Backend",
        duration:"3.5months"
    }
]

function Page6(props){
    return(
        <div>
            <h2>Variables in Functional component</h2>
            <h3>x={x} and y={y},sum ={x+y}</h3>
            <h3>{str}</h3>
            <h3>{isUser}</h3>
            <div>
                {
                    Users?.map((item,index)=>{
                    return(
                        <li key={index}> {item}</li>
                    )
                 })
                }       
            </div>
            <div>
                {
                    courses?.map((item,index)=>{
                        return(
                            <div key={index}>
                                <h3>id={item.id}</h3>
                                <h3>title={item.title}</h3>
                                <h3>duration={item.duration}</h3>
                            </div>
                        )
                    })
                }
            </div>
        </div>
    )
}

export default Page6