import React, { useState } from "react";
import { Container, Row, Col, Form, Button, Card } from "react-bootstrap";
import axiosclient from "../../utils/axiosClient";

const Login = () => {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  // Handle input change
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  // Handle form submit
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      console.log("Login Data:", formData);

      let response = await axiosclient.post("/user-login", {
        email: formData.email,
        password: formData.password,
      });

      console.log(response);

      
      if(response.status === 200){
        alert('User logged in successfully')
      }else if (error.response?.status === 400) {
            alert("User not found");
        } 
        // ✅ Other errors
        else {
            alert("Login failed. Please try again.");
        }
        // clear form
      setFormData({ email: "", password: "" });
      

    } catch (error) {
      console.error(
        "Login Error:",
        error.response?.data || error.message
      );
            setFormData({ email: "", password: "" });
      
    }
  };

  return (
    <Container fluid className="vh-100 d-flex align-items-center bg-light">
      <Row className="w-100 shadow-lg rounded overflow-hidden">

        {/* Left Side Image */}
        <Col md={6} className="p-0 d-none d-md-block">
          <img
            src="https://imgs.search.brave.com/lUIj-unxtz04H7lLKTQC_po9C--TUG_bK6TOwGqjTzE/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9jZG5p/Lmljb25zY291dC5j/b20vaWxsdXN0cmF0/aW9uL3ByZW1pdW0v/dGh1bWIvbG9naW4t/cGFnZS1pbGx1c3Ry/YXRpb24tc3ZnLWRv/d25sb2FkLXBuZy0z/NzgzOTU0LnBuZw"
            alt="Login"
            className="img-fluid h-100 w-100"
            style={{ objectFit: "cover" }}
          />
        </Col>

        {/* Right Side Form */}
        <Col md={6} className="d-flex align-items-center justify-content-center bg-white">
          <Card className="border-0 w-75">
            <Card.Body>
              <h2 className="text-center mb-4">Welcome Back</h2>

              <Form onSubmit={handleSubmit}>
                <h3 className="text-center mb-4">Sign In</h3>

                {/* Email */}
                <Form.Group className="mb-3">
                  <Form.Label>Email</Form.Label>
                  <Form.Control
                    type="email"
                    name="email"
                    placeholder="Enter your email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />
                </Form.Group>

                {/* Password */}
                <Form.Group className="mb-4">
                  <Form.Label>Password</Form.Label>
                  <Form.Control
                    type="password"
                    name="password"
                    placeholder="Enter your password"
                    value={formData.password}
                    onChange={handleChange}
                    required
                  />
                </Form.Group>

                <Button
                  variant="primary"
                  type="submit"
                  className="w-100 mb-3"
                >
                  Login
                </Button>

                <p className="text-center mb-0">
                  Don’t have an account?{" "}
                  <a
                    href="/register"
                    className="text-primary fw-semibold text-decoration-none"
                  >
                    Sign Up
                  </a>
                </p>
              </Form>
            </Card.Body>
          </Card>
        </Col>

      </Row>
    </Container>
  );
};

export default Login;
