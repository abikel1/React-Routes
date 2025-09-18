import React, { useState } from 'react'
import GameValue from "./gameValue"

const Game = () => {
    const [count,setCount]=useState(0);
  return (
    <div>
      <button onClick={() => setCount((c) => c + 1)}>העלה ניקוד</button>
      <GameValue value={count} />
    </div>
  )
}

export default Game
