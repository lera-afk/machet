import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import Mainbnr from './main_banner.jsx'
import Left from './left_element.jsx'
import Other from './other_banner.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Mainbnr />
    <Left image3='//images01.nicepage.com/4f/10/4f103d0d1961cdc4106f7d35087a7ba4.png' image1 = '//images01.nicepage.com/b4/2c/b42c9b5c0b10ec9330cf1eee4564fd4b.png' image2 = '//images01.nicepage.com/eb/36/eb36d20d64c4920455f20ff76cf8e359.jpeg' colour = '#b878d8'/>
    <Right image3='//images01.nicepage.io/c0/90/c0905aba8de274df8f98ec01b20fc307.png' image1 = '//images01.nicepage.io/66/71/667159c191f1ea45b5aaa780ae847e26.png' image2 = '//images01.nicepage.io/1b/34/1b340f01549a6ed4e987bae3386e725c.jpeg' clr = '#d2d878' text2 = 'Hohothot'/>
    <Other />
  </StrictMode>,
)