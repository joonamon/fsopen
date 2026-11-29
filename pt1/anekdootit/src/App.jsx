import { useState } from 'react'

const Button = (props) => (
  <button className="custom-button" onClick={props.onClick}>
    {props.text}
  </button>
)

const getRandomInt = (min, max) => {
  min = Math.ceil(min)
  max = Math.floor(max)
  const aRandomInt = Math.floor(Math.random()*(max-min+1)) + min
  console.log("Function 'getRandomInt' produced a random integer:", aRandomInt)
  return aRandomInt
}

const App = () => {
  const anecdotes = [
    'If it hurts, do it more often.',
    'Adding manpower to a late software project makes it later!',
    'The first 90 percent of the code accounts for the first 90 percent of the development time...The remaining 10 percent of the code accounts for the other 90 percent of the development time.',
    'Any fool can write code that a computer can understand. Good programmers write code that humans can understand.',
    'Premature optimization is the root of all evil.',
    'Debugging is twice as hard as writing the code in the first place. Therefore, if you write the code as cleverly as possible, you are, by definition, not smart enough to debug it.',
    'Programming without an extremely heavy use of console.log is same as if a doctor would refuse to use x-rays or blood tests when dianosing patients.',
    'The only way to go fast, is to go well.',
    'There are two kinds of programming languages in the world, but there are also Python and PHP.'
  ]
  
  const [selected, setSelected] = useState(0)
  
  const handleSelectRandom = () => {
    const randomSelected = getRandomInt(0, anecdotes.length-1)
    setSelected(randomSelected)
  }
  
  const [votes, setVotes] = useState(Array(anecdotes.length).fill(0))
  
  const handleUpvote = () => {
    const votesCopy = [...votes]
    votesCopy[selected] += 1
    setVotes(votesCopy)
    console.log("Anecdote number", selected, "gained one upvote!")
  }
  
  // Not the most efficient way to do this, but certainly the simplest!
  const bestIndex = votes.indexOf(Math.max(...votes))
  
  // This could be cleaner, but the page is short enough that refactoring it
  // would probably just make it harder to understand.
  return (
    <>
    <h1>An anecdote:</h1>
    <div>
      {anecdotes[selected]}
    </div>
    <p></p>
    <p>(Upvotes: {votes[selected]})</p>
    <p></p>
    <Button text="random anecdote" onClick={handleSelectRandom} />
    <Button text="upvote anecdote" onClick={handleUpvote} />
    <h1>Best anecdote:</h1>
    <div>
      {anecdotes[bestIndex]}
    </div>
    <p></p>
    <p>(Upvotes: {votes[bestIndex]})</p>
    <p></p>
    <i>Note: There may be more than one anecdote with the same number of upvotes as the "best anecdote".</i>
    </>
  )
}

export default App