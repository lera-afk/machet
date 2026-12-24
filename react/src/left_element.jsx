import './left_element.css'

export default function Left({image1, image2, image3, text1, text2, text3, colour}){
    let bg_style1 = image1
    let bg_style2 = image2
    let bg_style3 = image3
    console.log(bg_style2)
    if (!image1){
        bg_style1 = 'https://livearena.ru/_nuxt/img/image-placeholder.9cc67c9.jpg'
    }
    if (!image2){
        bg_style2 = 'https://livearena.ru/_nuxt/img/image-placeholder.9cc67c9.jpg'
    }
   
    if (!image3){
        bg_style3 = 'https://livearena.ru/_nuxt/img/image-placeholder.9cc67c9.jpg'
    }
    let txt1 = text1
    let txt2 = text2
    let txt3 = text3
    if(!text1){
        txt1 ='Hot Beverages'
    }
    if(!text2){
        txt2 ='for Hours'
    }
    if(!text3){
        txt3 ='The Insulated Classic 20oz is based on our classic stainless steel water bottle combined with Climate Lock™ double-wall vacuum insulation, keeping drinks hot for 20 hours and iced for 50 hours! Klean Coat™ powder coat finish is 4X more durable, chip-resistant and safe for people and planet.'

    }
    let colorr = colour
    if(!colour){
        colorr = '#696969'
    }
    return(
        <>
            <div className="marginizer"></div>
            <div className="thewrapp">
                <div className="imgs_pack_1">
                    <div style={{backgroundImage: `url(${bg_style1})`, height:'470px',width:'53px'}}></div>
                    <div style={{backgroundImage: `url(${bg_style2})`, height:'470px',width:'470px'}}></div>
                    <div id='bottleview' style={{backgroundImage: `url(${bg_style3})`, height:'290px',width:'140px',marginBottom:'-55px'}}></div>
                </div>

                <div className="text_pack_2">
                    <h1 className = 'h11'>{txt1}</h1>
                    <h2 className = 'h22' style={{color: colorr}}>{txt2}</h2>
                    <p >{txt3}</p>
                    <a href='https://www.kleankanteen.com/pages/klean-coat' style={{textDecoration:'underline', color:colorr,marginTop:'50px'}}>VIEW DETAILS</a>
                </div>
            </div>
            <div className="bottomlines">
                <div className="ln1" style={{backgroundColor: colorr, width:'1000px'}}></div>
                <div className="ln2" style={{backgroundColor: colorr, width:'20px'}}></div>
            </div>
        </>
    )

}