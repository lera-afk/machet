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
    <Left image1 = '' image2 = '' image3 = '' text1 = '' text2 = '' text3 = '' colour = '' />
    <Left image1 = '//images01.nicepage.com/35/1b/351b72ad6d1246bf5424b72efd9f9941.png' image2 = '//images01.nicepage.com/a6/31/a631e67c3d3598c178fa509126b07fee.jpeg' image3 = '//images01.nicepage.com/a7/71/a77192162193a168b9ef10d46b6f2bb6.png' text1 = 'Top Collections' text2 = 'Smart Bottle' text3 = 'DRINK REMIND: 2 Hour drink reminder. After starting drinking water mode, it will issue a reminder alarm every 2 hours for drinking water. Mist SPARY: Can be used directly after make-up. Beauty Spray and sports cup 2 in 1, the atomizer and the cup are joined together perfectly.' colour = '#f04b2b' />
    <Other />
  </StrictMode>,
)