import './left_element.css';
import cub1 from './assets/cub1.jpeg'

export default function LeftElement1() {
  return (
    <>
      <div className="leftElement_Wrap">
        <div className="leftElement_text1">
        <p >KLEAN KANTEEN</p>
        <img className="cubImage" src={cub1} alt="" />
      </div>
      <div className="leftElement_text2">
        <h1>Горячие напитки</h1>
        <h3>часами</h3>
        <p>
          Insulated Classic на 20 унций основан на нашей классической бутылке для воды из нержавеющей стали в сочетании с двойной вакуумной изоляцией Climate Lock™.
          Она позволяет сохранять напитки горячими до 20 часов и замороженными до 50 часов!
        </p>
        <h4>VIEW DETAILS</h4>
      </div>
      </div>
    </>
  );
}