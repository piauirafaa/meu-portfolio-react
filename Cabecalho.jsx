import { Navbar, Container, Nav } from 'react-bootstrap';

function Cabecalho(){
    return(
        <Navbar
           bg="dark"
           data-bs-theme="dark"
           expand="lg"
           style={{padding: '18px 0'}}>
           <Container>
             <Navbar.Brand style={{
                fontSize: '24px',
                fontWeight: 'bold'
             }}>Meu Perfil</Navbar.Brand>
             <Nav>
                <Nav.Link href="#perfil">Perfil</Nav.Link>
                <Nav.Link href="#sobre">Sobre</Nav.Link>
                <Nav.Link href="#contato">Contato</Nav.Link>
             </Nav>
           </Container>
        </Navbar>
    );
}
export default Cabecalho;