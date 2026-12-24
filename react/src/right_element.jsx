import './left_element.css'

export default function Left({img1, img2, img3, textT1, textT2, textT3, clr}){
    let bg_style1 = img1
    let bg_style2 = img2
    let bg_style3 = img3
    console.log(bg_style2)
    if (!img1){
        bg_style1 = 'https://images01.nicepage.io/66/71/667159c191f1ea45b5aaa780ae847e26.png'
    }
    if (!img2){
        bg_style2 = 'https://images01.nicepage.io/1b/34/1b340f01549a6ed4e987bae3386e725c.jpeg'
    }
   
    if (!img3){
        bg_style3 = 'https://images01.nicepage.io/c0/90/c0905aba8de274df8f98ec01b20fc307.png'
    }
    let txt1 = textT1
    let txt2 = textT2
    let txt3 = textT3
    if(!textT1){
        txt1 ='Hydro Flask'
    }
    if(!textT2){
        txt2 ='Бутылки воды'
    }
    if(!textT3){
        txt3 ='Бутылка для вина на 25 унций вмещает всю стандартную бутылку вина объемом 750 мл и оснащена изоляцией TempShield ™, чтобы белые оставались идеально охлажденными, а красные - при комнатной температуре. Бутылка для вина объемом 25 унций изготовлена из прочной нержавеющей стали профессионального качества. не сохранит и не передаст ароматы, а отверстие Pure Pour ™ позволяет легко заливать и выливать без подтеков.'

    }
    let colorr = clr
    if(!clr){
        colorr = '#696969'
    }
    return(
        <>
            <div className="marginizer"></div>
            <div className="thewrapp">
                <div className="text_pack_2">
                    <h1 className = 'h11'>{txt1}</h1>
                    <h2 className = 'h22' style={{color: colorr}}>{txt2}</h2>
                    <p >{txt3}</p>
                    <a href='https://www.kleankanteen.com/pages/klean-coat' style={{textDecoration:'underline', color:colorr,marginTop:'50px'}}>VIEW DETAILS</a>
                </div>
                <div className="imgs_pack_1">
                    <div style={{backgroundImage: `url(${bg_style1})`, height:'470px',width:'53px'}}></div>
                    <div style={{backgroundImage: `url(${bg_style2})`, height:'470px',width:'470px'}}></div>
                    <div id='bottleview' style={{backgroundImage: `url(${bg_style3})`, height:'290px',width:'140px',marginBottom:'-55px'}}></div>
                </div>
                
            </div>
            <div className="bottomlines">
                <div className="ln2" style={{backgroundColor: colorr, width:'20px'}}></div>
                <div className="ln1" style={{backgroundColor: colorr, width:'1000px'}}></div>
            </div>
        </>
    )

}