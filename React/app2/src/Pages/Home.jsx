import React from 'react'
import MyCard from './MyCard'
import MyButton from '../Component/MyButton'
import Mycounter from '../Component/Mycounter'

const Home = () => {
    const handleSave=()=>{
        alert('Save')
    }
    const handleJoin=()=>{
        alert('Join')
    }
    const handleEdit=()=>{
        alert('Edit')
    }
    const handleDelete=()=>{
        alert('Delete')
    }

  return (
    <>
    
    {/* <MyCard tittle='Headphone' dec='Premium sound with stylish design.' img='https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600'/>
    <MyCard tittle='Wireless-Headphone' dec='Premium sound with stylish design.' img='https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600'/>
    <MyCard tittle='jdhjhjd' dec='Premium esign.' img='https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600'/> */}

    {/* <MyButton color='green' text='save' handleClick={handleSave} />  <br /><br />
    <MyButton color='blue' text='join' handleClick={handleJoin} /><br /><br />
    <MyButton color='gold' text='Edit' handleClick={handleEdit} /><br /><br />
    <MyButton color='red' text='Delete' handleClick={handleDelete} /><br /><br />
     */}
    <Mycounter/>

     </>

    


  )
}

export default Home