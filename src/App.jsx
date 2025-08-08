
import { Content, Footer, Header } from 'antd/es/layout/layout'
import './App.css'
import { Col, Row } from 'antd'
import Header2 from './components/Header';
import Footer2 from './components/Footer';



function App() {
  //local variable
  
  

  return (
    <>
    <Header2 />
    
    <Content className="m_tbdr" >
      <Row>
        <Col span={8} className="m_tbdr">A</Col>
        <Col span={16} className="m_tbdr">B</Col>
      </Row>


      
      </Content>
      <Footer2 />
    
    
      
    </>
  )
}

export default App
