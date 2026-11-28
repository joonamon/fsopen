import { useState } from 'react'
import './App.css' // Being stylish results in better feedback

const Button = (props) => (
  <button className="feedback-button" onClick={props.onClick}>
    {props.text}
  </button>
)

// A bit of a dumb refactor since it was already clean before
// but need to follow instructions to complete the exercise
const StatisticLine = (props) => {
  return (
    <tr>
      <td>{props.text}</td>
      <td>{props.stat.toFixed(props.rounding)}</td>
    </tr>
  )
  
}

const Statistics = (props) => {
  if (props.nr !== 0) {
    return (
      <table id="statistics">
        <tbody>
          <StatisticLine className="fb-count" text="good" stat={props.gd} rounding={0} />
          <StatisticLine className="fb-count" text="neutral" stat={props.nt} rounding={0} />
          <StatisticLine className="fb-count" text="bad" stat={props.bd} rounding={0} />
          <StatisticLine text="ratings given" stat={props.nr} rounding={0} />
          <StatisticLine text="average rating" stat={props.ar} rounding={2} />
          <StatisticLine text="percent positive (%)" stat={props.pp} rounding={0} />
        </tbody>
      </table>
    )
  }
  else {
    return (
      <div id="statistics">
        <p>(no feedback yet)</p>
      </div>
    )
  }
}

const App = () => {
  const [good, setGood] = useState(0)
  const [neutral, setNeutral] = useState(0)
  const [bad, setBad] = useState(0)
  const numberOfRatings = good+neutral+bad
  const averageRating = (1*good+0*neutral-1*bad)/numberOfRatings
  const percentPositive = good/numberOfRatings*100
  
  return (
    <div>
      <h1 className="custom-heading">feedback buttons</h1>
        <Button onClick={() => setGood(good+1)} text="good" />
        <Button onClick={() => setNeutral(neutral+1)} text="neutral" />
        <Button onClick={() => setBad(bad+1)} text="bad" />
      <h1 className="custom-heading">feedback given</h1>
        <Statistics gd={good} nt={neutral} bd={bad} nr={numberOfRatings} ar={averageRating} pp={percentPositive} />
    </div>
  )
}

export default App