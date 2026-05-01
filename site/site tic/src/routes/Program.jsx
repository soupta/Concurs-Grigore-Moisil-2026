import React from 'react'
import p1 from './assets/pag1.jpg'
import p2 from './assets/pag2.jpg'

function Program()
{
    return(
        <div className='home1'>
            <div className='center'>
            <img src={p1} width="90%"></img>
            <img src={p2} width="90%"></img>
            
        </div>
        </div>
    );
}

export default Program;