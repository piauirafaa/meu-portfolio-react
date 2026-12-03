import { Container, Alert } from 'react-bootstrap';

function Rodape(){
    return(
        <Container
          id="contato"
          style={{ marginTop: '50px', marginBottom: '20px'}}>
            <Alert
              variant="dark"
              style={{
                textAlign: 'center',
                borderRadius: '15px',
                padding: '25px'
              }}>
                <Alert.Heading>Contato</Alert.Heading>
                <p>Obrigado pela visita!</p>
                <p style={{marginBottom: '0'}}>Desenvolvido com React e Bootstrap.</p>
              </Alert>
        </Container>
    );
}
export default Rodape;