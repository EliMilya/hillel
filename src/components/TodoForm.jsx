import { Formik, Form, Field } from 'formik';
import { Button, FormGroup, FormLabel, FormControl } from 'react-bootstrap';
import PropTypes from 'prop-types';

const TodoForm = ({ onAddTodo }) => {
  return (
    <Formik
      initialValues={{ title: '' }}
      validate={(values) => {
        const errors = {};
        if (!values.title.trim()) {
          errors.title = 'Поле не може бути порожнім';
        }
        return errors;
      }}
      onSubmit={(values, { resetForm }) => {
        onAddTodo(values.title);
        resetForm();
      }}
    >
      {({ errors, touched }) => (
        <Form className="mb-4">
          <FormGroup>
            <FormLabel>Нова задача</FormLabel>
            <Field name="title">
              {({ field }) => (
                <FormControl
                  {...field}
                  type="text"
                  placeholder="Введіть назву задачі"
                  isInvalid={touched.title && errors.title}
                />
              )}
            </Field>
            {touched.title && errors.title && (
              <div className="text-danger mt-1">{errors.title}</div>
            )}
          </FormGroup>
          <Button type="submit" variant="primary" className="mt-2">
            Додати
          </Button>
        </Form>
      )}
    </Formik>
  );
};

TodoForm.propTypes = {
  onAddTodo: PropTypes.func.isRequired,
};

export default TodoForm;
