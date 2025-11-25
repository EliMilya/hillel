import React from 'react';
import PropTypes from 'prop-types';
import { Modal, Button, Form } from 'react-bootstrap';
import { Formik } from 'formik';
import * as Yup from 'yup';
import { PhoneInput } from 'react-international-phone';
import './ContactFormModal.scss';

const contactSchema = Yup.object().shape({
  name: Yup.string()
    .required("Ім'я є обов'язковим полем")
    .min(2, "Ім'я має містити щонайменше 2 символи"),
  phone: Yup.string()
    .required("Телефон є обов'язковим полем")
    .min(10, "Телефон має містити щонайменше 10 символів"),
  email: Yup.string()
    .email("Невірний формат email")
    .nullable(),
  company: Yup.string().nullable(),
  position: Yup.string().nullable(),
  notes: Yup.string().nullable()
});

const ContactFormModal = ({ show, onHide, onSave, editingContact }) => {
  const isEditMode = !!editingContact;

  const initialValues = editingContact || {
    name: '',
    phone: '',
    email: '',
    company: '',
    position: '',
    notes: ''
  };

  const handleSubmit = (values, { setSubmitting }) => {
    const cleanedValues = {
      name: values.name.trim(),
      phone: values.phone.trim(),
      email: values.email?.trim() || '',
      company: values.company?.trim() || '',
      position: values.position?.trim() || '',
      notes: values.notes?.trim() || ''
    };

    onSave(cleanedValues);
    setSubmitting(false);
  };

  return (
    <Modal show={show} onHide={onHide} size="lg" centered>
      <Modal.Header closeButton>
        <Modal.Title>
          {isEditMode ? 'Редагувати контакт' : 'Додати новий контакт'}
        </Modal.Title>
      </Modal.Header>

      <Formik
        initialValues={initialValues}
        validationSchema={contactSchema}
        onSubmit={handleSubmit}
        enableReinitialize
      >
        {({
          values,
          errors,
          touched,
          handleChange,
          handleBlur,
          handleSubmit,
          setFieldValue,
          isSubmitting
        }) => (
          <Form onSubmit={handleSubmit}>
            <Modal.Body>
              <Form.Group className="mb-3">
                <Form.Label>
                  Ім'я <span className="text-danger">*</span>
                </Form.Label>
                <Form.Control
                  type="text"
                  name="name"
                  value={values.name}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  isInvalid={touched.name && errors.name}
                  placeholder="Введіть ім'я контакту"
                />
                <Form.Control.Feedback type="invalid">
                  {errors.name}
                </Form.Control.Feedback>
              </Form.Group>

              <Form.Group className="mb-3">
                <Form.Label>
                  Телефон <span className="text-danger">*</span>
                </Form.Label>
                <PhoneInput
                  defaultCountry="ua"
                  value={values.phone}
                  onChange={(phone) => setFieldValue('phone', phone)}
                  inputClassName={`form-control ${
                    touched.phone && errors.phone ? 'is-invalid' : ''
                  }`}
                  inputStyle={{ width: '100%' }}
                />
                {touched.phone && errors.phone && (
                  <div className="invalid-feedback d-block">
                    {errors.phone}
                  </div>
                )}
              </Form.Group>

              <Form.Group className="mb-3">
                <Form.Label>Email</Form.Label>
                <Form.Control
                  type="email"
                  name="email"
                  value={values.email}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  isInvalid={touched.email && errors.email}
                  placeholder="example@domain.com"
                />
                <Form.Control.Feedback type="invalid">
                  {errors.email}
                </Form.Control.Feedback>
              </Form.Group>

              <Form.Group className="mb-3">
                <Form.Label>Компанія</Form.Label>
                <Form.Control
                  type="text"
                  name="company"
                  value={values.company}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  placeholder="Назва компанії"
                />
              </Form.Group>

              <Form.Group className="mb-3">
                <Form.Label>Посада</Form.Label>
                <Form.Control
                  type="text"
                  name="position"
                  value={values.position}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  placeholder="Посада в компанії"
                />
              </Form.Group>

              <Form.Group className="mb-3">
                <Form.Label>Нотатки</Form.Label>
                <Form.Control
                  as="textarea"
                  rows={3}
                  name="notes"
                  value={values.notes}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  placeholder="Додаткова інформація про контакт"
                />
              </Form.Group>

              <div className="text-muted small">
                <span className="text-danger">*</span> — обов'язкові поля
              </div>
            </Modal.Body>

            <Modal.Footer>
              <Button variant="secondary" onClick={onHide}>
                Скасувати
              </Button>
              <Button
                variant="primary"
                type="submit"
                disabled={isSubmitting}
              >
                {isEditMode ? 'Зберегти зміни' : 'Додати контакт'}
              </Button>
            </Modal.Footer>
          </Form>
        )}
      </Formik>
    </Modal>
  );
};

ContactFormModal.propTypes = {
  show: PropTypes.bool.isRequired,
  onHide: PropTypes.func.isRequired,
  onSave: PropTypes.func.isRequired,
  editingContact: PropTypes.shape({
    id: PropTypes.string,
    name: PropTypes.string,
    phone: PropTypes.string,
    email: PropTypes.string,
    company: PropTypes.string,
    position: PropTypes.string,
    notes: PropTypes.string
  })
};

export default ContactFormModal;
