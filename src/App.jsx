import { useState, useCallback , useEffect  , useRef} from "react"


function App() {
  const [length, setLength] = useState(8);
  const [numbersAllowed, setNumbersAllowed] = useState(false);
  const [charectersAllowed, setCharectersAllowed] = useState(false);
  const [Password, setPassword] = useState(" -- No password Generated Yet -- ");
  const passwordGenerator = useCallback(() => {
    let pass = "";
    let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";
    if (numbersAllowed) {
      str += "0123456789";
    }
    if (charectersAllowed) {
      str += "!@#$%^&-_+=[]{}~`";
    }
    for (let index = 1; index <= length; index++) {
      let charIndx = Math.floor(Math.random() * str.length + 1);
      console.log(charIndx);
      pass += str[charIndx];
      console.log(`password generated is ${pass}`);

    }
    setPassword(pass);

  }, [length, numbersAllowed, charectersAllowed, setPassword]);
  useEffect( ()=>{
    passwordGenerator() ; 
  } , [length , numbersAllowed , charectersAllowed , passwordGenerator])
  const passref =  useRef(null);
  const copyPasswordtoClipBoard = useCallback( ()=>{
    passref.current?.select()
    window.navigator.clipboard.writeText(Password) ; 
    // const showres = document.createElement('h2') ; 
    // showres.innerText("password coppied") ; 
    // showres.style.color = "green" ; 
    // const mainDiv =  document.getElementById("main") ; 
    // mainDiv.appendChild(showres) ; 

  } , [Password])
 
  return (
    <div className="w-full max-w-md mx-auto shadow-md rounded-lg px-4 py-3 my-8 bg-gray-800 text-orange-500" id="main">
      <h1 className="text-white text-xl text-center my-3">Password Generator</h1>
      <div className="flex shadow rounded-lg overflow-hidden mb-4">
        <input type="text"
          value={Password}
          className="outline-none w-full py-1 px-3 bg-white"
          readOnly
          ref={passref}
        />
        <button className=" outline-none bg-blue-700 text-white px-3 py-0.5 shrink-0" onClick={copyPasswordtoClipBoard}>Copy</button>

      </div>
      <div className=" flex justify-center gap-[5px]">
        <label htmlFor="length"> length :{length}</label>
        <input
          min={8}
          max={100}
          value={length}
          className="cursor-pointer"
          onChange={(e) => { setLength(e.target.value)}}
          type="range"
          name="length"
          id="length" />
        <label htmlFor="IsCharAllowed"> Charecters : </label>
        <input type="checkbox" name="IsCharAllowed" id="IsCharAllowed"
          defaultChecked={charectersAllowed}
          onChange={() => { setCharectersAllowed((prev) => !prev) }}
        />
        <label htmlFor="IsNumAllowed"> Numbers : </label>
        <input type="checkbox" name="IsNumAllowed" id="IsNumAllowed"
          defaultChecked={numbersAllowed}
          onChange={() => {
            setNumbersAllowed((prev) => !prev);
          }}
        />
      </div>

    </div>
  )
}

export default App
