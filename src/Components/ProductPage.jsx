import React, { useState } from 'react'
import { Button, Card, CardActionArea, CardActions, CardContent, CardMedia, styled, TextField, Typography, } from '@mui/material'
import { Link } from 'react-router-dom'

function ProductPage({ pops }) {

  const [search, setSearch] = useState('')

  const filterPops = pops.filter((pop) => pop.name.toLowerCase().includes(search.toLowerCase()))

  const CustomButton = styled(Button)({
    //backgroundColor: '#d32fcd',
    color: '#d32fa2',
    fontSize:7,
    marginTop: -40,
    marginBottom:-20
  })
  return (
    <div style={{backgroundImage:URL}} >
      <TextField className=''  fullWidth  label="Search any pops..." variant="filled"  value={search} onChange={(e) => setSearch(e.target.value)}/>
      <Typography variant='h2' sx={{textAlign:"center" ,color:'deeppink'}}>Our POPS!!!</Typography>
      <div className='mt-3 flex gap-3'>
        {filterPops.length ? filterPops.map((pop) => (
          <Card  key={pop.id} sx={{width:200 ,height:200}}>
            <CardActionArea>
              <CardMedia
                component="img"
                className='h-25'
                image={pop.url}
                alt=""
              />
              <CardContent>
                <Typography  sx={{fontSize:10}} component="div" >
                  {pop.name}
                </Typography>
                <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                  {pop.price}
                </Typography>
              </CardContent>
            </CardActionArea>
            <CardActions>
              <Link to={`/product/${pop.id}`}><CustomButton>Add to Cart</CustomButton></Link>
            </CardActions>
          </Card>)) : <p>No match found</p>}
      </div>
    </div>
  )
}

export default ProductPage
