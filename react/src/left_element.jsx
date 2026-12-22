import './left_element.css';
import cub1 from './assets/cub1.jpeg';
import bottle from './assets/bottle.png';

export default function LeftElement1() {
  return (
    <div className="leftElement_Wrap">
      <div className="leftElement_brand">
        <p>KLEAN KANTEEN</p>
        <span className="brandLine" />
      </div>

      <div className="leftElement_photo">
        <img src={cub1} alt="Klean Kanteen" />
      </div>

      <div className="purpleBar" />

      <div className="leftElement_text2">
        <h1>Горячие напитки</h1>
        <h3>часами</h3>
        <p>
          Insulated Classic на 20 унций основан на нашей классической бутылке <br />
          для воды из нержавеющей стали в сочетании с двойной вакуумной<br />
          изоляцией Climate Lock™. Она позволяет сохранять напитки горячими<br />
          в течение 20 часов и замороженными до 50 часов!
        </p>
        <h4>VIEW DETAILS</h4>
      </div>

      <img className="bottle" src={bottle} alt="Бутылка" />
      <div className="rightBar" />
    </div>
  );
}