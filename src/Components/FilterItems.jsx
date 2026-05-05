import React, { useState } from 'react'

function FilterItems() {
    const data=[
        {name:'Ann',age:20,course:'React'},
        {name:'Carrie',age:32,course:'php'},
        {name:'Shreya',age:29,course:'java'}
    ]
    const [search,setSearch]=useState('')
    function handleChange(e){
       setSearch(e.target.value)
    }
    const filterData=data.filter((element)=>
    element.name.toLowerCase().includes(search.toLowerCase())||
    element.age.toString().includes(search)||
    element.course.toLowerCase().includes(search.toLowerCase()))
  return (
    <div>
      <input className='bg-blue-400 hover:bg-yellow-300' type="text" value={search} placeholder='search' onChange={handleChange}/>
      <table>
        <thead>
            <tr>
                <th>Name</th>
                <th>Age</th>
                <th>Course</th>
            </tr>
        </thead>
        <tbody>
            {filterData.length>0?(
                filterData.map(element=>(
                    <tr>
                        <td>{element.name}</td>
                        <td>{element.age}</td>
                        <td>{element.course}</td>
                    </tr>
                ))
            ):(<tr>
                <td colSpan={4} style={{textAlign:'center'}}>No match found</td>
            </tr>)}
        </tbody>
      </table>
    </div>
  )
}

export default FilterItems
