import React, {useState} from 'react'




export const TextForm = (props) => {

    const handleUpClick =() =>{
        //console.log("Uppercase was clicked" + text);
        let newText = text.toUpperCase();
        setText(newText);
        props.showAlert("Converted to uppercase", "success");
    }

    const handleLoClick =() =>{
        //console.log("Uppercase was clicked" + text);
        let newText = text.toLowerCase();
        setText(newText);
        props.showAlert("Converted to lowercase", "success");
    }

    const handleOnChange =(event) =>{
       // console.log("On change");
        setText(event.target.value);
    }

    const handleClCLick =() => {
      let newText = "";
      setText(newText);
      props.showAlert("clear text", "success");
    }

    const handleSenCLick =() =>{
      function newText(str) {
        if(!str) {
          return "";
        }
        return str
        .toLowerCase()
        .split(" ")
        .map((word) => {
            return word.charAt(0).toUpperCase() + word.slice(1);
        })
        .join(" ");
      }
      setText(newText);
      props.showAlert("sentence capitalized", "success");
    }

    const handleCopy =() =>{
      
      navigator.clipboard.writeText(text);
      
      props.showAlert("copy text", "success");
    }

    const handleExtraSpaces =() =>{
      let newText = text.split(/[ ]+/);
      setText(newText.join(" "))
      props.showAlert("removed extra spaces", "success");
    }


     const [text, setText] = useState('');
     //text = "new text";
    // setText("new text");
   
  return (
    <>
    <div className='container' style={{color: props.mode === 'dark' ? 'white' : '#042743'}}>
      <h1 className='mb-4'> {props.heading}</h1>
        <div className="mb-3">
        <textarea className="form-control" value={text} onChange={handleOnChange} style={{backgroundColor: props.mode === 'dark' ? '#13466e' : 'white',
          color: props.mode === 'dark' ? 'white' : '#042743' }}  id="myBox" rows="8"></textarea>
        </div>
           <button disabled={text.length===0} className="btn-btn-primary mx-1 my-1" onClick={handleLoClick}>Convert to Lowercase</button>
           <button disabled={text.length===0} className="btn-btn-primary mx-1 my-1" onClick={handleUpClick}>Convert to uppercase</button>
           <button disabled={text.length===0} className='btn-btn-primary mx-1 my-1' onClick={handleClCLick}>Clear text</button>
           <button disabled={text.length===0} className='btn-btn-primary mx-1 my-1' onClick={handleSenCLick}>Sentence case</button>
           <button disabled={text.length===0} className='btn-btn-primary mx-1 my-1' onClick={handleCopy}> Copy </button>
           <button disabled={text.length===0} className="btn-btn-primary mx-1 my-1" onClick={handleExtraSpaces}> Handle spaces </button>
           
    </div>

    <div className="container my-3" style={{color: props.mode === 'dark' ? 'white' : '#042743'}}>
      <h2>Your text summary</h2>
      <p> {text.split(/\s+/).filter((element)=>{return element.length!==0}).length} words, {text.length} characters</p>
        <p> {0.008 * text.split(" ").filter((element) => {return element.length!==0}).length} Minutes read</p>
        <h2>preivew</h2>
        <p>{text.length>0?text : "Nothing to Preview"}</p>
    </div>
    </>
  )
}
