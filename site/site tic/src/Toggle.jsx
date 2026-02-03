
function Toggle({handleChange, isChecked}) 
{
    return(
        <>
        <div className='toggle-mare'>
            <input type='checkbox' id="check" className='toggle' onChange={handleChange}
            checked={isChecked}
            />
            <label>Dark Mode</label>
        </div>
        </>
    );
}

export default Toggle