import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Form from 'react-bootstrap/Form';
import Button from 'react-bootstrap/Button';

function AppContact() {
  return (
    <section id="contact" className="block contact-block">
      <Container fluid>
        <div className="title-holder">
          <h2>Contact us</h2>
          <div className="subtitle">get connected with us</div>
        </div>
        <Form className='contact-form'>
          <Row>
            <Col sm={4}>
              <Form.Control type="text" placeholder="Enter your full name" required />
            </Col>
            <Col sm={4}>
              <Form.Control type="email" placeholder="Enter your email address" required />
            </Col>
            <Col sm={4}>
              <Form.Control type="tel" placeholder="Enter your contact number" required />
            </Col>
          </Row>
          <Row>
            <Col sm={12}>
              <Form.Control as="textarea" placeholder="Enter your contact message" required />
            </Col>
          </Row>
          <div className='btn-holder'>
            <Button type="submit">Submit</Button>
          </div>
        </Form>
      </Container>
      <div className='google-map'>
            <iframe
                title="map"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3232.1255130853133!2d106.84471958812026!3d-6.18837194314706!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e69f4463cbc5309%3A0x6f8fc0faf956abdf!2sPT%20Pertamina%20Regional%20JBB!5e0!3m2!1sid!2sid!4v1773676673066!5m2!1sid!2sid"
                width="600"
                height="450"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                ></iframe>
        </div>
      <Container fluid>
        <div className='contact-info text-center'>
            <ul className="list-unstyled">
            <li>
                <i className="fas fa-envelope me-2"></i>
                hello@gmail.com
            </li>
            <li>
                <i className="fas fa-phone me-2"></i>
                123-456-789
            </li>
            <li>
                <i className="fas fa-map-marker-alt me-2"></i>
                Jakarta, Indonesia
            </li>
            </ul>
        </div>
        </Container>
    </section>
  );
}

export default AppContact;