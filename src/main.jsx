import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
//javascript부분
//지금 열려져있는 html파일 중 아이디가 root라고 하는 녀셕을 찾아서 안에다가 <APP/>을 넣어주어라 ..열어라..
//<App/> : react 는 javascript와 html을 혼합해서 사용한다.(확장 문법)
//ctrl을 누르고 마우스를 <App/>에 가져다대면 하이퍼링크 연결됨.