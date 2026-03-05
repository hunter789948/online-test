import { useState } from "react"
import { questions } from "./questions"

function App(){

const [current,setCurrent] = useState(0)
const [answers,setAnswers] = useState({})
const [submitted,setSubmitted] = useState(false)

const handleChange = (e)=>{
setAnswers({
...answers,
[current]: e.target.value
})
}

const nextQuestion = ()=>{
if(current < questions.length-1){
setCurrent(current+1)
}
}

const prevQuestion = ()=>{
if(current > 0){
setCurrent(current-1)
}
}

const submitTest = ()=>{
setSubmitted(true)
}

if(submitted){
return(
<div style={{padding:"40px", textAlign:"center"}}>
<h1>Test Done ✅</h1>
<p>Your answers have been submitted.</p>
</div>
)
}

return(

<div style={{padding:"40px"}}>

<h1>Excel & Power BI Test</h1>

<h2>Question {current+1}</h2>

<p>{questions[current].question}</p>

<textarea
rows="5"
style={{width:"500px"}}
value={answers[current] || ""}
onChange={handleChange}
/>

<br/><br/>

<button onClick={prevQuestion}>Previous</button>

<button onClick={nextQuestion} style={{marginLeft:"10px"}}>
Next
</button>

<button onClick={submitTest} style={{marginLeft:"20px"}}>
Submit Test
</button>

</div>

)
}

export default App