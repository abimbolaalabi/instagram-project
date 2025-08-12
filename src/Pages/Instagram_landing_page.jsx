import React from 'react'
import"./Instagram_landing_page.css"
import Post_info from '../Component/post_info'
import Middle_side from '../Component/Middle_side/Middle_side'
import LeftSide from '../Component/Left/LeftSide'
import Right from '../Component/Right/Right'
const Instagram_landing_page = () => {
  return (
  
    <div className='instagram_page_container'>
       <LeftSide/>
        <div className='left_side'></div>
       <Middle_side/>
        <div className='right_side'></div>
       <Right/>
          
        
        <div className='friends_container'></div>
    </div>
  
  )
}

export default Instagram_landing_page