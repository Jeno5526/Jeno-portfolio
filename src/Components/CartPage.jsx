import { Link, useParams } from "react-router-dom";
import React from 'react'
import { Box, Button, Card, CardActionArea, CardContent, CardMedia, styled, Typography } from "@mui/material";

const CartPage = ({pops}) => {
    let {productId}=useParams();
    const product=pops.find((pop)=>(
        pop.id===productId
    ))
    if(!product){
        return <h2>Pop not found</h2>
    }
     const CustomButton = styled(Button)({
        //backgroundColor: '#d32fcd',
        color: '#d32fa2',
        fontSize:10,
        margin:10
      })
  return (
    <div>
      <Typography variant='h2' sx={{textAlign:"center"}}>   Pops Cart </Typography>
      <Typography variant="h4">{product.name}</Typography>
     <Card sx={{height:150, width:150,margin:2,position:'relative',left:50,right:20 }}>
      <CardActionArea>
        <CardMedia component="img"
                height='50 px'
                image={product.url}
                alt=""/>      
      </CardActionArea>
     </Card>
     <Typography>Price:{product.price}</Typography>
     <CustomButton >Confirm</CustomButton>
     <Link to='/'><CustomButton>Remove</CustomButton></Link>
    </div>
  )
}

export default CartPage
