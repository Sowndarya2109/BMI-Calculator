import React, { useState } from 'react'
import underweight from '../assets/underweight.jpg'
import normalweight from '../assets/normalweight.jpg'
import overweight from '../assets/overweight.avif'
import obese from '../assets/obese.avif'

function BMI_calculator() {
    const[name, setName] = useState("");
    const[height, setHeight] = useState("");
    const[weight, setWeight] = useState("");
    const[heightUnit, setHeightUnit] = useState("cm");
    const[weightUnit, setWeightUnit] = useState("kg");
    const[bmi, setBmi] = useState(null);
    const[message, setMessage] = useState("");
    const[image, setImage] = useState("");
    const[result, setResult] = useState(false);

    const calculateBMI = (e) => {
      e.preventDefault();

        if(!name || !height || !weight){
            alert("Please enter valid values");
            return;
        }
        let heightInMeters;
        let weightInKg;
        if(heightUnit === "cm"){
          heightInMeters = height/100;
        }else{
          heightInMeters = height;
        }
        if(weightUnit === "pounds"){
          weightInKg = weight*0.453592;
        }else{
          weightInKg = weight;
        }
        const bmiValue = weightInKg / (heightInMeters*heightInMeters)
        setBmi(bmiValue.toFixed(2));

        if(bmiValue < 18.5){
          setMessage("UnderWeight 😩")
          setImage(underweight)
        }
        else if(bmiValue < 24.9){
          setMessage("Normal 😃")
          setImage(normalweight)
        }
        else if(bmiValue < 29.9){
          setMessage("OverWeight 😯")
          setImage(overweight)
        }
        else{
          setMessage("Obese 😭")
          setImage(obese)
        }
        setResult(true); 
    }

    const handleReset = (e)=> {
      setResult(false);
      setBmi(null);
      setMessage("");
      setImage("");
      setName("");
      setHeight("");
      setWeight("");
      setHeightUnit("cm");
      setWeightUnit("kg");
    }
  return (
    <div className="bmi-container">
    <div className="bmi-card">
    <div style={{textAlign:"center"}}>
      <h1>BMI CALCULATOR</h1>
      {!result && (
      <form onSubmit={calculateBMI}>
        Name <input className="input-field" type="text" value={name} placeholder='enter your name' onChange={(e)=> setName(e.target.value)}/><br/><br/>
        Height <input className="input-field" type="number" value={height} placeholder='enter your height' onChange={(e)=> setHeight(e.target.value)}/><br/><br/>
        <select className="select-field" value={heightUnit} onChange={(e)=>setHeightUnit(e.target.value)}>
          <option value="cm">cm</option>
          <option value="m">m</option>
        </select><br/><br/>
        Weight <input className="input-field" type="number" value={weight} placeholder='enter your weight' onChange={(e)=> setWeight(e.target.value)}/><br/><br/>
        <select className="select-field" value={weightUnit} onChange={(e)=>setWeightUnit(e.target.value)}>
          <option value="kg">kg</option>
          <option value="pounds">pounds</option>
        </select><br/><br/>
        <button className="btn-primary" type="submit">Calculate BMI</button>
      </form>
      )}

      {result && (
        <div>
          <h3>{name}</h3> <br/>
          <h3>Your bmi: {bmi}</h3><br/>
          <h4>{message}</h4><br/>
          <img src={image} alt="bmi status" height="150"/><br/><br/>
          <button className="btn-secondary" onClick={handleReset}>Calculate Again</button>
        </div>
      )}
    </div>
    </div>
    </div>
  )
}

export default BMI_calculator
