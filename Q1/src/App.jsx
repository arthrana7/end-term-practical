import React from 'react'
import Child from './Components/Child'

function Parent() {
  const name = "Arth";
  const age = 18;

  return (
    <>
    <h1>Parent Component</h1>
    <Child name = {name} age = {age} />
    </>
  )
}

export default Parent;
