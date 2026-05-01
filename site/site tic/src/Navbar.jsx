import logo from './assets/logo2026.jpg'
import { Link } from 'react-router-dom'


function Navbar()
{
    return(
        <>
        <div className="nav">
            <img className='poza-grigore' src={logo} height='1%'    width='50%'></img>
            <h1>Concurs Moisil - 2026</h1>
            <div className='links'>
                
                <Link className='link' to='/home'>
                home <br/>
                </Link>
                

                
                <Link className='link' to='/program'>
                program <br/>
                </Link>
                
                <Link className='link' to='/sm'>
                satu mare<br/>
                </Link>
                

                
                <Link className='link' to='/participanti'>
                participanti <br/>
                </Link>
                

                
                <Link className='link' to='/regulament'>
                regulament<br/>
                </Link>
                

                
                <Link className='link' to='/subiecte'>
                subiecte<br/>
                </Link>
                

                
                <Link className='link' to='/rezultate'>
                rezultate<br/>
                </Link>
                

                
                <Link className='link' to='/parteneri'>
                parteneri<br/>
                </Link>
                

                
                <Link className='link' to='/contact'>
                contact<br/>
                </Link>
                
                
                
            </div>
        </div>
        </>
    );
}

export default Navbar;