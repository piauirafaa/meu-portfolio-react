import { Card, Button, Container } from 'react-bootstrap';

function CartaoPerfil(){
    return(
        <Container fluid="md" style={{padding:'40px 15px'}}>
            <Card style={{
                maxWidth: '450px',
                margin: 'auto',
                textAlign: 'center',
                borderRadius: '18px',
                border: 'none',
                boxShadow: '0 5px 20px rgba(0,0,00.12)'
            }}>
                <Card.Body style={{padding: '40px 30px'}}>
                    <Card.Title style={{fontSize: '28px'}}>Maria Silva</Card.Title>
                    <Card.Subtitle style={{
                        color: '#6c757d',
                        margin: '15px 0'
                    }}>Estudante de Desenvolvimento Web</Card.Subtitle>
                    <Card.Text style={{lineHeight: '1.7'}}>
                        Ola! Me chamo Maria.
                        Gosto de tecnologia e inovaçao!
                    </Card.Text>
                    <Button variant="primary" href="#contato">Entre em contato</Button>
                </Card.Body>
            </Card>
        </Container>
    );
}
export default CartaoPerfil;