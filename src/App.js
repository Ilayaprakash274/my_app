import React, { useState } from 'react';
import './App.css';

const SignUp=() =>{
  const [fname, setFirstName] = useState('');
  const [Uname, setUserName] = useState('');
  const [mobile, setMobileNumber] = useState('');
  const [Email, setEmail] = useState('');
  const [NewPassword, setNewpassword] = useState('');
  const [ConfirmPassword, setConfirmPassword] = useState('')
  const [submit, setSubmit] = useState(false);
  const [isFormValid, setIsFormValid] = useState(false);
  const handleMobileChange = (e) => {
    let value = e?.target?.value.replace(/\D/g, '');
    if (!isNaN(value)) {
      if (value?.length > 10) {
        value = value.slice(0, 10);
      }
      setMobileNumber(value);
    }


  };
  const handleclick = () => {
    let isFormValid = fname && Uname && mobile.length === 10 && NewPassword == ConfirmPassword;
    setIsFormValid(isFormValid);
    setSubmit(true)

  };
  return (
    <div className='form'>
      <h1>SignUp</h1>
      <label> Name:<span className='mandatory'>5</span></label>
      <input
        type="text"
        value={fname}
        onChange={(e) => setFirstName(e.target.value)}
        placeholder='Enter your Name'></input>
      {submit && !fname && <span className='indicator'>This field is important</span>}<br />

      <label>  UserName:<span className='mandatory'>*</span></label>
      <input
        type="password"
        value={Uname}
        onChange={(e) => setUserName(e.target.value)}
        placeholder="Enter your Username">
      </input>
      {submit && !Uname && <span className='indicator'>This field is important</span>}<br />
      <label>Mobile Number:<span className='mandatory'>*</span></label>
      <input
        type="tel"
        value={mobile}
        onChange={(e) => handleMobileChange(e)}
        placeholder="Enter your 10 digit MobileNumber">
      </input>
      {submit && !mobile && <span className='indicator'>This field is important</span>}<br />
      <label>Email:<span>(optional)</span></label>
      <input
        type="text"
        value={Email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder='Enter your email'></input>
      <label> New Password<span className='mandatory'>*</span></label>
      <input
        type="password"
        value={NewPassword}
        onChange={(e) => setNewpassword(e.target.value)}
        placeholder="Enter 8 digit password">
      </input>
      <span>(Enter the valid password that should contain Uppercase,Lowercase,Numbers and Symbols )</span><br />
      {submit && !NewPassword && <span className='indicator'>This field is important</span>}<br />
      <label>Confirm Password<span className='mandatory'>*</span></label>
      <input
        type="password"
        value={ConfirmPassword}
        onChange={(e) => setConfirmPassword(e.target.value)}
        placeholder="Re-Enter your Password"></input>
      {submit && !ConfirmPassword && <span className='indicator'>This field is important</span>}
      {submit && NewPassword !== ConfirmPassword && <span className="indicator">Password does not match</span>}


      <button onClick={handleclick}>Sign Up</button>
      {submit && isFormValid && (<p>Sucessfully Submited,{fname}</p>)}
      <h4 style={{ textAlign: "center" }}>
        Already you have an account? SignIn
      
      </h4>

    </div>
  );
};

export default SignUp;